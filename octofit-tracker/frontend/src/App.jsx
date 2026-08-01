import { useEffect, useState } from 'react'
import './App.css'
import { createActivity, fetchActivities } from './api'

function App() {
  const [activities, setActivities] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState({ title: '', type: 'Workout', duration: 30 })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadActivities = () => {
    fetchActivities()
      .then((nextActivities) => {
        setActivities(nextActivities)
        setError('')
      })
      .catch(() => setError('Unable to reach the OctoFit API.'))
  }

  useEffect(() => {
    loadActivities()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      await createActivity({
        title: form.title,
        type: form.type,
        duration: Number(form.duration),
      })
      setForm({ title: '', type: 'Workout', duration: 30 })
      loadActivities()
    } catch (submitError) {
      setError(submitError.message || 'Unable to create the activity.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h1 className="display-6 fw-bold mb-3">OctoFit Tracker</h1>
              <p className="lead text-muted mb-4">
                A modern multi-tier fitness application with a React frontend, an Express API, and MongoDB-backed data services.
              </p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <span className="badge bg-primary">React 19</span>
                <span className="badge bg-success">Vite</span>
                <span className="badge bg-info text-dark">Express + TypeScript</span>
                <span className="badge bg-warning text-dark">MongoDB</span>
              </div>

              <form onSubmit={handleSubmit} className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="form-label">Activity title</label>
                  <input
                    className="form-control"
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                    required
                    placeholder="Morning run"
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Type</label>
                  <select
                    className="form-select"
                    value={form.type}
                    onChange={(event) => setForm({ ...form, type: event.target.value })}
                  >
                    <option value="Workout">Workout</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Mobility">Mobility</option>
                    <option value="Recovery">Recovery</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Duration (min)</label>
                  <input
                    className="form-control"
                    type="number"
                    min="1"
                    value={form.duration}
                    onChange={(event) => setForm({ ...form, duration: event.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : 'Add activity'}
                  </button>
                </div>
              </form>

              <h2 className="h5 fw-semibold">Recent activity</h2>
              {error ? <p className="text-danger">{error}</p> : null}
              <ul className="list-group mt-3">
                {activities.length === 0 ? (
                  <li className="list-group-item text-muted">No activities recorded yet.</li>
                ) : (
                  activities.map((activity) => (
                    <li key={activity._id} className="list-group-item d-flex justify-content-between align-items-center">
                      <span>
                        <strong>{activity.title}</strong>
                        <br />
                        <small className="text-muted">{activity.type} • {activity.duration} min</small>
                      </span>
                      <span className="badge bg-light text-dark">{new Date(activity.completedAt).toLocaleDateString()}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
