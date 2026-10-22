# Leccion 08: Anadir Colaborador

## Que se aprende en esta leccion?

En esta leccion se aprende a agregar un colaborador a un repositorio de GitHub y a configurar una regla de proteccion en la rama master para que ningun cambio pueda fusionarse sin ser revisado y aprobado previamente.

---

## Puntos clave explicados

- **Agregar un colaborador desde Settings**
  Desde el repositorio en GitHub se va a Settings > Collaborators > Add people. Se puede buscar al colaborador por nombre de usuario, nombre completo o email de GitHub. Una vez encontrado se envia la invitacion.

- **La invitacion llega por correo**
  El colaborador recibe un correo en la cuenta asociada a su cuenta de GitHub con el asunto de la invitacion. Debe hacer clic en el correo y aceptar la invitacion para tener acceso al repositorio.

- **Acceso del colaborador**
  Una vez aceptada la invitacion, el colaborador puede ver el repositorio y todos sus archivos y commits. Puede clonarlo y empezar a trabajar desde su propio computador.

- **Regla de proteccion de rama (Branch Protection Rule)**
  Ademas de agregar al colaborador, el instructor explica como proteger la rama master para que nadie, ni siquiera el colaborador, pueda hacer push directo a master sin pasar por una revision. Esto se configura en Settings > Branches > Add branch protection rule. Se activa la opcion que requiere al menos una aprobacion de revisor antes de poder hacer merge de cualquier pull request.

- **Por que proteger la rama master**
  En un entorno real, la rama `master` o `main` contiene el codigo de produccion. Si un colaborador sube codigo con errores directamente ahi, puede romper el sistema. La regla de proteccion obliga a que todo cambio sea revisado antes de llegar a master.

- **Como queda el flujo con la proteccion**
  El colaborador tendra que: crear una rama, hacer su trabajo, hacer commit, y enviar un pull request desde esa rama. El administrador del repositorio revisara el codigo, lo aprobara y recien entonces se podra hacer el merge a master.

---

## Ejemplo sencillo

```
Flujo para agregar colaborador:

1. GitHub -> Settings -> Collaborators -> Add people
2. Buscar por usuario o email del colaborador
3. Enviar invitacion
4. El colaborador recibe correo y acepta

Configurar proteccion de rama:
1. GitHub -> Settings -> Branches -> Add branch protection rule
2. Branch name pattern: master
3. Activar: Require a pull request before merging
4. Activar: Require approvals (1 revisor minimo)
5. Guardar con "Create"

Resultado: nadie puede hacer push directo a master,
todo cambio debe pasar por pull request y aprobacion
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Concepto | Explicacion |
|---|---|
| `Collaborators` | Seccion en Settings de GitHub para gestionar colaboradores del repositorio |
| `Invitacion` | Mecanismo de GitHub para agregar acceso a otro usuario al repositorio |
| `Branch Protection Rule` | Regla que protege una rama de recibir cambios directos sin revision |
| `Require approvals` | Opcion que exige al menos un revisor antes de poder hacer merge |
| `Pull request review` | Proceso de revision y aprobacion obligatoria antes del merge |

---

## Resumen final en pocas palabras

Para agregar un colaborador se va a Settings > Collaborators en GitHub y se envia una invitacion al usuario. El colaborador la acepta desde su correo y obtiene acceso al repositorio. Adicionalmente, se configura una regla de proteccion en la rama master que obliga a que todos los cambios pasen por un pull request con aprobacion antes de poder fusionarse. Esto protege el codigo de produccion de errores involuntarios.
