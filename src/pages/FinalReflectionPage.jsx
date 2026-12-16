import { Link } from 'react-router-dom'

export default function FinalReflectionPage() {
  return (
    <div className="page-content">
      <section className="page-intro reflection-intro">
        <p className="eyebrow">CIERRE DEL CURSO</p>
        <h1>Reflexión final.</h1>
        <p>Una mirada a los aprendizajes, retos y objetivos que deja el recorrido por Desarrollo de Aplicaciones Web.</p>
      </section>
      <section className="panel reserved-panel">
        <span className="reserved-mark" aria-hidden="true">✳</span>
        <h2>Una mirada al camino recorrido</h2>
        <p>Durante el curso fui comprendiendo cómo se relacionan las distintas tecnologías que participan en una aplicación web. Comencé con los fundamentos de la web, HTML y CSS, avancé hacia JavaScript y React, y luego estudié Python, PHP, Django, las APIs y los microservicios. Este recorrido me permitió entender mejor la conexión entre la interfaz, la lógica del servidor y el intercambio de información.</p>
        <p>Uno de mis principales retos fue reconocer cómo se relacionan las herramientas y cuándo conviene utilizar cada una. Dividir los problemas en partes pequeñas, consultar documentación, probar ejemplos y revisar los errores me ayudó a avanzar. También aprendí que organizar el código, validar los datos y comprobar distintos casos son partes esenciales del desarrollo, no tareas que deban dejarse para el final.</p>
        <p>El portafolio reúne los temas, reflexiones y evidencias del proceso, y me permite volver sobre lo aprendido. A la vez, terminar el curso no significa dominar todas las tecnologías estudiadas: necesito seguir practicando, reforzar la seguridad de las aplicaciones, mejorar mis pruebas y profundizar en el diseño backend.</p>
        <p>Como siguiente objetivo, quiero aplicar estos conocimientos en proyectos que respondan a necesidades reales, con interfaces claras, componentes reutilizables, servicios bien definidos y documentación que facilite su mantenimiento. Este proceso me enseñó que aprender desarrollo web requiere constancia, investigación y disposición para corregir y mejorar las soluciones.</p>
        <Link className="text-link" to="/cuaderno">Revisar el cuaderno de aprendizaje <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  )
}
