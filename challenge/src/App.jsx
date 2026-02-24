import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

function App() {
  const [candidate, setCandidate] = useState(null);
  const [estado, setEstado] = useState("Cargando...");
  const [jobs, setJobs] = useState([]);
  const [repoUrls, setRepoUrls] = useState({});
  const [submitStatus, setSubmitStatus] = useState("");

  const handleRepoChange = (jobId, value) => {
  setRepoUrls((prev) => ({
    ...prev,
    [jobId]: value,
  }));
};

const handleSubmit = (jobId) => {
  console.log({
  uuid: candidate.uuid,
  candidateId: candidate.candidateId,
  jobId: jobId,
  repoUrl: repoUrls[jobId].trim(),
});
  fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      uuid: candidate.uuid,
      candidateId: candidate.candidateId,
      jobId: jobId,
      repoUrl: repoUrls[jobId],
    }),
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Error al enviar postulación");
      }
      return res.json();
    })
    .then(() => {
      setSubmitStatus("Postulación enviada correctamente ✅");
    })
    .catch(() => {
      setSubmitStatus("Error al enviar la postulación ❌");
    });
};
  useEffect(() => {
    fetch(`${BASE_URL}/api/candidate/get-by-email?email=cesarelisandro8@gmail.com`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al obtener candidato");
        }
        return res.json();
      })
      .then((data) => {
        setCandidate(data);
        setEstado("Datos cargados");
      })
      .catch(() => {
        setEstado("Error al cargar datos");
      });
  }, []);
  useEffect(() => {
  fetch(`${BASE_URL}/api/jobs/get-list`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Error al obtener trabajos");
      }
      return res.json();
    })
    .then((data) => {
      setJobs(data);
    })
    .catch(() => {
      console.log("Error al cargar trabajos");
    });
}, []);

  return (
    <div>
      <h1>{estado}</h1>

      {candidate && (
        <div>
          <p>
            Nombre: {candidate.firstName} {candidate.lastName}
          </p>
          <p>Email: {candidate.email}</p>
          <h2>Posiciones abiertas</h2>
          
{jobs.map((job) => (
  <div key={job.id} style={{ marginBottom: 20 }}>
    <p><strong>{job.title}</strong></p>

    <input
      type="text"
      placeholder="https://github.com/lisslichi/challenge_Nimble_Gravity"
      value={repoUrls[job.id] || ""}
      onChange={(e) => handleRepoChange(job.id, e.target.value)}
      style={{ width: "300px", marginRight: "10px" }}
    />

    <button
  disabled={!candidate}
  onClick={() => handleSubmit(job.id)}
>
  Submit
</button>
  </div>
))}

{submitStatus && <p>{submitStatus}</p>}
        </div>
      )}
    </div>
  );
}
export default App; 