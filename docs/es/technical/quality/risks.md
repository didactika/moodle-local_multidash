---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Riesgos

Exposición: alta, media o baja. Arquitectura: sí cuando el riesgo puede cambiar la estructura del plugin.

| ID | Riesgo | Exposición | Arquitectura | Mitigación | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| R-001 | Moodle cambia el funcionamiento de la página del Área personal o de sus bloques, sobre los que se construye cada panel. | alta | sí | Todo lo relativo a los bloques está en una clase (`classes/dashboard/block_pages.php:29`); las comprobaciones automáticas se ejecutan en el primer y el último Moodle de la rama. | openDashboard, arrangeSections, createDashboard |
| R-002 | Las líneas para Moodle 4.5 a 5.2 y para Moodle 5.3 tienen interfaces distintas y dejan de comportarse igual. | media | sí | Comparten los servicios, los textos y los once escenarios que se prueban en el navegador. | orderDashboards, arrangeSections, designDashboard |
| R-003 | Un fichero de importación de fuera contiene algo dañino o demasiado grande. | media | no | Límites de RN-010, una capacidad propia, bloques solo si la persona puede añadirlos, y una revisión antes de crear nada. | importDashboards |
| R-004 | Un fichero exportado saca datos personales del sitio. | media | no | Solo exporta un panel quien puede cambiarlo, y se le pregunta antes de descargar datos de personas. | exportDashboards |
| R-005 | Se desinstala el plugin que añadió un tipo de audiencia. | baja | no | Sus reglas no las cumple nadie y las demás siguen contando (RN-003). | chooseAudience, addAudienceTypes |
