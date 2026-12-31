import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ProtectedRoute from './routes/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import api from './services/api'
import toast from 'react-hot-toast'

function DashboardLayout({ children, title }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navForRole = {
    student: [['/dashboard', 'Overview'], ['/opportunities', 'Opportunities'], ['/applications', 'Applications'], ['/drives', 'Placement drives'], ['/interviews', 'Interviews'], ['/notifications', 'Notifications'], ['/profile', 'Profile']],
    recruiter: [['/dashboard', 'Overview'], ['/company', 'Company'], ['/recruiter/jobs', 'Jobs'], ['/recruiter/applications', 'Applicants']],
    officer: [['/dashboard', 'Overview'], ['/officer/students', 'Students'], ['/officer/companies', 'Companies'], ['/officer/jobs', 'Job approvals'], ['/officer/announcements', 'Announcements']],
    admin: [['/dashboard', 'Overview'], ['/officer/students', 'Students'], ['/officer/companies', 'Companies'], ['/officer/jobs', 'Jobs'], ['/officer/announcements', 'Announcements']],
  }
  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">P</span> PlaceMate</div>
        <nav>
          {(navForRole[user.role] || navForRole.student).map(([to, label]) =>
            <Link className={location.pathname === to ? 'active' : ''} to={to} key={to}>{label}</Link>
          )}
        </nav>
        <button className="logout-button" onClick={logout}>Sign out</button>
      </aside>
      <section className="dashboard-main">
        <header className="topbar">
          <div><small>PlaceMate / {title}</small><h1>{title}</h1></div>
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        </header>
        {children}
      </section>
    </main>
  )
}

function Overview() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  useEffect(() => { api.get('/dashboard').then(({ data }) => setStats(data.stats)).catch(() => toast.error('Unable to load dashboard')) }, [])
  return (
    <DashboardLayout title={`Good to see you, ${user.name}`}>
      <section className="dashboard-grid">
        {stats ? Object.entries(stats).map(([key, value]) =>
          <article className="stat-card" key={key}><span>{key.replace(/([A-Z])/g, ' $1')}</span><strong>{value}</strong><small>Live database record</small></article>
        ) : <article className="stat-card"><strong>Loading...</strong></article>}
      </section>
      <article className="empty-panel"><h2>Workspace overview</h2><p>Use the navigation to manage your role-specific placement activities.</p></article>
    </DashboardLayout>
  )
}

function ProfilePage() {
  const [form, setForm] = useState({ phone:'', collegeName:'', registrationNumber:'', department:'', graduationYear:'', cgpa:'', backlogs:0, skills:'', projects:[], certifications:'', resumeUrl:'' })
  useEffect(() => { api.get('/profile').then(({ data }) => {
    const p = data.profile || {}
    setForm({ ...p, graduationYear:p.graduationYear || '', cgpa:p.cgpa ?? '', skills:(p.skills || []).join(', '), certifications:(p.certifications || []).join(', ') })
  }) }, [])
  const submit = async (event) => {
    event.preventDefault()
    try {
      await api.put('/profile', { ...form, graduationYear:Number(form.graduationYear), cgpa:Number(form.cgpa), backlogs:Number(form.backlogs), skills:form.skills.split(',').map(v=>v.trim()).filter(Boolean), certifications:form.certifications.split(',').map(v=>v.trim()).filter(Boolean) })
      toast.success('Profile saved')
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to save profile') }
  }
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })
  return <DashboardLayout title="Student profile"><form className="content-panel form-grid" onSubmit={submit}>
    {[
      ['phone','Phone'], ['collegeName','College name'], ['registrationNumber','Registration number'], ['department','Department'],
      ['graduationYear','Graduation year'], ['cgpa','CGPA'], ['backlogs','Backlogs'], ['skills','Skills (comma separated)'], ['certifications','Certifications (comma separated)'], ['resumeUrl','Resume URL']
    ].map(([key,label]) => <label className="field" key={key}>{label}<input type={['graduationYear','cgpa','backlogs'].includes(key)?'number':'text'} value={form[key] ?? ''} onChange={set(key)} required={['collegeName','registrationNumber','department','graduationYear','cgpa'].includes(key)} /></label>)}
    <button className="primary-button" type="submit">Save profile</button>
  </form></DashboardLayout>
}

function Opportunities() {
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  useEffect(() => { api.get('/jobs', { params: { search } }).then(({data})=>setJobs(data.jobs)).catch(()=>toast.error('Unable to load jobs')) }, [search])
  const apply = async (id) => {
    try { await api.post(`/jobs/${id}/apply`); toast.success('Application submitted') }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to apply') }
  }
  return <DashboardLayout title="Placement opportunities">
    <div className="toolbar"><input className="search-input" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search opportunities" /></div>
    <div className="card-list">{jobs.map(job => <article className="content-panel job-card" key={job._id}>
      <div><h2>{job.title}</h2><p>{job.company?.name} • {job.location || 'Location not specified'}</p></div>
      <button className="primary-button" onClick={()=>apply(job._id)}>Apply</button>
    </article>)}</div>
  </DashboardLayout>
}

function Applications() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  useEffect(() => {
    api.get('/applications/mine')
      .then(({data})=>setItems(data.applications))
      .catch((requestError)=>setError(requestError.response?.data?.message || 'Unable to load applications'))
  }, [])
  return <DashboardLayout title="My applications">
    {error && <p className="notice">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Job</th><th>Status</th><th>Applied</th></tr></thead><tbody>{items.map(a=><tr key={a._id}><td>{a.job?.title || 'Unknown job'}</td><td><span className={`status ${a.status}`}>{a.status}</span></td><td>{a.createdAt ? new Date(a.createdAt).toLocaleDateString() : '-'}</td></tr>)}</tbody></table></div>
  </DashboardLayout>
}

function CompanyPage() {
  const [form, setForm] = useState({ name:'', website:'', industry:'', location:'', description:'' })
  const [status, setStatus] = useState('')
  useEffect(()=>api.get('/company/me').then(({data})=>{ if(data.company){setForm(data.company);setStatus(data.company.status)} }).catch(()=>{}),[])
  const submit = async e => { e.preventDefault(); try { const {data}=await api.post('/company',form); setStatus(data.company.status); toast.success(data.message)} catch(error){toast.error(error.response?.data?.message||'Unable to save company')} }
  const set = key => e => setForm({...form,[key]:e.target.value})
  return <DashboardLayout title="Company profile">{status && <p className="notice">Verification status: <strong>{status}</strong></p>}<form className="content-panel form-grid" onSubmit={submit}>
    {['name','website','industry','location','description'].map(key=><label className="field" key={key}>{key[0].toUpperCase()+key.slice(1)}{key==='description'?<textarea value={form[key]||''} onChange={set(key)} />:<input value={form[key]||''} onChange={set(key)} required={key==='name'} />}</label>)}
    <button className="primary-button">Submit for verification</button>
  </form></DashboardLayout>
}

function RecruiterJobs() {
  const [jobs,setJobs]=useState([])
  const [form,setForm]=useState({title:'',description:'',location:'',employmentType:'full-time',salary:'',eligibility:{minimumCgpa:0,maximumBacklogs:10,departments:[],graduationYears:[]}})
  const load=()=>api.get('/jobs/mine').then(({data})=>setJobs(data.jobs))
  useEffect(()=>{load()},[])
  const submit=async e=>{e.preventDefault();try{await api.post('/jobs',form);setForm({title:'',description:'',location:'',employmentType:'full-time',salary:'',eligibility:{minimumCgpa:0,maximumBacklogs:10,departments:[],graduationYears:[]}});load();toast.success('Job submitted')}catch(error){toast.error(error.response?.data?.message||'Unable to create job')}}
  const close=async id=>{await api.patch(`/jobs/${id}/close`);load();toast.success('Job closed')}
  const setEligibility=(key,value)=>setForm({...form,eligibility:{...form.eligibility,[key]:value}})
  return <DashboardLayout title="Job postings"><form className="content-panel form-grid" onSubmit={submit}>
    <label className="field">Title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
    <label className="field">Description<textarea required value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
    <label className="field">Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label>
    <label className="field">Employment type<select value={form.employmentType} onChange={e=>setForm({...form,employmentType:e.target.value})}><option>full-time</option><option>internship</option><option>part-time</option><option>contract</option></select></label>
    <label className="field">Minimum CGPA<input type="number" min="0" max="10" value={form.eligibility.minimumCgpa} onChange={e=>setEligibility('minimumCgpa',Number(e.target.value))}/></label>
    <label className="field">Maximum backlogs<input type="number" min="0" value={form.eligibility.maximumBacklogs} onChange={e=>setEligibility('maximumBacklogs',Number(e.target.value))}/></label>
    <button className="primary-button">Create job</button>
  </form><div className="card-list">{jobs.map(job=><article className="content-panel job-card" key={job._id}><div><h2>{job.title}</h2><span className={`status ${job.status}`}>{job.status}</span></div>{job.status!=='closed'&&<button className="secondary-button" onClick={()=>close(job._id)}>Close</button>}</article>)}</div></DashboardLayout>
}

function DrivesPage() {
  const [drives,setDrives]=useState([])
  const [error,setError]=useState('')
  useEffect(()=>{
    api.get('/drives')
      .then(({data})=>setDrives(data.drives))
      .catch((requestError)=>setError(requestError.response?.data?.message || 'Unable to load placement drives'))
  },[])
  return <DashboardLayout title="Placement drives">
    {error && <p className="notice">{error}</p>}
    <div className="card-list">{drives.map(drive=><article className="content-panel job-card" key={drive._id}>
      <div><h2>{drive.name}</h2><p>{drive.company?.name} • {drive.company?.location}</p><p>{drive.job?.title}</p></div>
      <span className={`status ${drive.status}`}>{drive.status}</span>
    </article>)}</div>
  </DashboardLayout>
}

function InterviewsPage() {
  const [interviews,setInterviews]=useState([])
  const [error,setError]=useState('')
  useEffect(()=>{
    api.get('/interviews')
      .then(({data})=>setInterviews(data.interviews))
      .catch((requestError)=>setError(requestError.response?.data?.message || 'Unable to load interviews'))
  },[])
  return <DashboardLayout title="Interviews">
    {error && <p className="notice">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Round</th><th>Company</th><th>Date</th><th>Mode</th><th>Status</th></tr></thead><tbody>
      {interviews.map(item=><tr key={item._id}><td>{item.round}</td><td>{item.company?.name || '-'}</td><td>{item.scheduledAt ? new Date(item.scheduledAt).toLocaleString() : '-'}</td><td>{item.mode}</td><td><span className={`status ${item.status}`}>{item.status}</span></td></tr>)}
    </tbody></table></div>
  </DashboardLayout>
}

function NotificationsPage() {
  const [notifications,setNotifications]=useState([])
  const [error,setError]=useState('')
  useEffect(()=>{
    api.get('/notifications')
      .then(({data})=>setNotifications(data.notifications))
      .catch((requestError)=>setError(requestError.response?.data?.message || 'Unable to load notifications'))
  },[])
  return <DashboardLayout title="Notifications">
    {error && <p className="notice">{error}</p>}
    <div className="card-list">{notifications.map(item=><article className="content-panel" key={item._id}><h2>{item.title}</h2><p>{item.message}</p></article>)}</div>
  </DashboardLayout>
}

function OfficerStudents() {
  const [students,setStudents]=useState([])
  const [error,setError]=useState('')
  useEffect(()=>{
    api.get('/officer/students')
      .then(({data})=>setStudents(data.students))
      .catch((requestError)=>setError(requestError.response?.data?.message || 'Unable to load students'))
  },[])
  return <DashboardLayout title="Registered students">
    {error && <p className="notice">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Department</th><th>CGPA</th><th>Graduation year</th></tr></thead>
      <tbody>{students.map(student=><tr key={student.id}><td>{student.name}</td><td>{student.email}</td><td>{student.profile?.department || '-'}</td><td>{student.profile?.cgpa ?? '-'}</td><td>{student.profile?.graduationYear ?? '-'}</td></tr>)}</tbody>
    </table></div>
  </DashboardLayout>
}

function RecruiterApplications() {
  const [items,setItems]=useState([])
  const load=()=>api.get('/applications/recruiter').then(({data})=>setItems(data.applications)).catch(()=>{})
  useEffect(()=>{load()},[])
  const update=async(id,status)=>{try{await api.patch(`/applications/${id}/status`,{status});load();toast.success('Status updated')}catch(error){toast.error(error.response?.data?.message||'Unable to update')}}
  return <DashboardLayout title="Applicants"><div className="card-list">{items.map(a=><article className="content-panel applicant" key={a._id}><div><h2>{a.student?.name}</h2><p>{a.student?.email} • {a.job?.title}</p></div><select value={a.status} onChange={e=>update(a._id,e.target.value)}><option>applied</option><option>shortlisted</option><option>interview</option><option>selected</option><option>rejected</option></select></article>)}</div></DashboardLayout>
}

function OfficerPage({ kind }) {
  const [items,setItems]=useState([])
  const [announcement,setAnnouncement]=useState({title:'',message:'',audience:'all'})
  const endpoint=kind==='companies'?'/officer/companies':kind==='jobs'?'/officer/jobs':null
  const load=useCallback(()=>{
    if (!endpoint) return
    api.get(endpoint)
      .then(({data})=>setItems(kind==='companies'?data.companies:data.jobs))
      .catch((error)=>toast.error(error.response?.data?.message || 'Unable to load records'))
  },[endpoint,kind])
  useEffect(()=>{ load() },[load])
  const review=async(id,status)=>{try{await api.patch(`/officer/${kind}/${id}/status`,{status});load();toast.success(`Updated to ${status}`)}catch(error){toast.error(error.response?.data?.message||'Unable to update')}}
  const publish=async e=>{e.preventDefault();try{await api.post('/announcements',announcement);setAnnouncement({title:'',message:'',audience:'all'});toast.success('Announcement published')}catch(error){toast.error(error.response?.data?.message||'Unable to publish')}}
  return <DashboardLayout title={kind==='companies'?'Company approvals':kind==='jobs'?'Job approvals':'Announcements'}>
    {kind==='announcements'?<form className="content-panel form-grid" onSubmit={publish}><label className="field">Title<input required value={announcement.title} onChange={e=>setAnnouncement({...announcement,title:e.target.value})}/></label><label className="field">Message<textarea required value={announcement.message} onChange={e=>setAnnouncement({...announcement,message:e.target.value})}/></label><label className="field">Audience<select value={announcement.audience} onChange={e=>setAnnouncement({...announcement,audience:e.target.value})}><option>all</option><option>student</option><option>recruiter</option></select></label><button className="primary-button">Publish</button></form>:<div className="card-list">{items.map(item=><article className="content-panel job-card" key={item._id}><div><h2>{kind==='companies'?item.name:item.title}</h2><span className={`status ${item.status}`}>{item.status}</span></div><div className="actions">{item.status!=='approved'&&<button className="primary-button" onClick={()=>review(item._id,'approved')}>Approve</button>}<button className="secondary-button" onClick={()=>review(item._id,'rejected')}>Reject</button></div></article>)}</div>}
  </DashboardLayout>
}
function App() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Overview />} />
        <Route element={<ProtectedRoute roles={['student']} />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/drives" element={<DrivesPage />} />
          <Route path="/interviews" element={<InterviewsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
        </Route>
        <Route element={<ProtectedRoute roles={['recruiter']} />}>
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
          <Route path="/recruiter/applications" element={<RecruiterApplications />} />
        </Route>
        <Route element={<ProtectedRoute roles={['officer','admin']} />}>
          <Route path="/officer/students" element={<OfficerStudents />} />
          <Route path="/officer/companies" element={<OfficerPage kind="companies" />} />
          <Route path="/officer/jobs" element={<OfficerPage kind="jobs" />} />
          <Route path="/officer/announcements" element={<OfficerPage kind="announcements" />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )
}

export default App
