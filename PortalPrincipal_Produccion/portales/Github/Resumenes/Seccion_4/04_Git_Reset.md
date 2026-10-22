# Leccion 04: Git Reset

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git reset`, que permite retroceder en el historial de commits del repositorio. Se explican sus tres variantes principales: `--mixed`, `--soft` y `--hard`, cada una con un comportamiento diferente respecto a donde quedan los archivos afectados.

---

## Puntos clave explicados

- **Que es git reset**
  Es un comando que permite "deshacer" commits del repositorio local, moviendo el HEAD y la referencia de la rama a un commit anterior. A diferencia de `git restore`, este comando si afecta el historial de commits.

- **Como se usa**
  Se ejecuta seguido de una opcion y del ID del commit al que se quiere regresar:
  ```
  git reset --opcion ID_commit
  ```
  El ID se obtiene con `git log --oneline`.

- **Opcion --mixed (por defecto)**
  Elimina los commits que estaban por encima del punto seleccionado del repositorio local y del staging, pero los archivos correspondientes siguen existiendo en el directorio de trabajo. Es como si los commits "se deshicieran" pero los archivos quedan disponibles para revisarlos o eliminarlos manualmente.

- **Opcion --soft**
  Elimina los commits del repositorio local, pero en lugar de devolver los archivos al directorio de trabajo, los deja en el area de staging (listos para hacer commit de nuevo). Es util cuando se quiere rehacer un commit con un mensaje diferente o con otros archivos incluidos.

- **Opcion --hard**
  Es la opcion mas drastica. Elimina los commits del repositorio local Y borra fisicamente los archivos del directorio de trabajo. Una vez ejecutado, los archivos que pertenecian a esos commits desaparecen. Hay que usarlo con mucha precaucion.

- **Advertencia importante**
  El `git reset --hard` es peligroso porque borra archivos permanentemente. En la practica cotidiana, el reset en general se usa poco, y cuando se necesita deshacer un commit lo mas recomendado es usar `git revert` (que se ve en la siguiente leccion).

---

## Ejemplo sencillo

Historial de commits:
```
git log --oneline
  a1b2 Agregado contacto
  c3d4 Agregado servicios
  e5f6 Agregado blog       <- quiero volver aqui
  g7h8 Agregado empresa
```

Con --mixed (devuelve al directorio de trabajo):
```
git reset --mixed e5f6
-> Los commits de servicios y contacto se eliminan del repositorio
-> Los archivos servicios.html y contacto.html siguen en la carpeta
-> git status muestra esos archivos como no rastreados
```

Con --soft (devuelve al staging):
```
git reset --soft e5f6
-> El commit de blog se elimina del repositorio
-> El archivo blog.html queda en el staging listo para hacer commit
-> Solo falta ejecutar git commit con un nuevo mensaje
```

Con --hard (borra todo):
```
git reset --hard ID_commit
-> Los commits por encima se eliminan
-> Los archivos fisicos tambien se borran del disco
-> No hay recuperacion posible sin herramientas especiales
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git reset --mixed ID` | Deshace commits y devuelve los archivos al directorio de trabajo (opcion por defecto) |
| `git reset --soft ID` | Deshace commits y devuelve los archivos al area de staging |
| `git reset --hard ID` | Deshace commits y borra fisicamente los archivos del disco. Usar con precaucion |
| `git log --oneline` | Muestra el historial con los ID de cada commit, necesarios para usar reset |
| `Directorio de trabajo` | La carpeta local donde se editan los archivos |
| `Area de staging` | Zona de preparacion entre el directorio de trabajo y el repositorio local |

---

## Resumen final en pocas palabras

`git reset` permite retroceder en el historial de commits con tres comportamientos distintos: `--mixed` devuelve los archivos al directorio de trabajo, `--soft` los deja en el staging y `--hard` los borra completamente. Debe usarse con precaucion, especialmente la opcion `--hard`. En la mayoria de los casos es mejor usar `git revert`, que es mas seguro y no destruye el historial.
