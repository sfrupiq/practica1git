# Webs del aula · DAW

Este repositorio reúne las webs del grupo en una sola portada. Cada alumno elige el tema y el diseño de su web y la desarrolla en la sección que le asigne el profesor. Usaremos Git para guardar avances y GitHub para revisar el trabajo antes de incorporarlo a `main`.

## URL de la web
https://contrary-morris-medicare-probe.trycloudflare.com

https://contrary-morris-medicare-probe.trycloudflare.com/Ejemplo_RSS/


## Ver la web

Después de clonar el repositorio, abre el `index.html` de la raíz en tu navegador y elige una de las 30 secciones del menú. También puedes consultar el código de cada sección desde este índice.

| 01–10 | 11–20 | 21–30 |
| --- | --- | --- |
| [Sección 01](Web_del_aula/seccion-01/) | [Sección 11](Web_del_aula/seccion-11/) | [Sección 21](Web_del_aula/seccion-21/) |
| [Sección 02](Web_del_aula/seccion-02/) | [Sección 12](Web_del_aula/seccion-12/) | [Sección 22](Web_del_aula/seccion-22/) |
| [Sección 03](Web_del_aula/seccion-03/) | [Sección 13](Web_del_aula/seccion-13/) | [Sección 23](Web_del_aula/seccion-23/) |
| [Sección 04](Web_del_aula/seccion-04/) | [Sección 14](Web_del_aula/seccion-14/) | [Sección 24](Web_del_aula/seccion-24/) |
| [Sección 05](Web_del_aula/seccion-05/) | [Sección 15](Web_del_aula/seccion-15/) | [Sección 25](Web_del_aula/seccion-25/) |
| [Sección 06](Web_del_aula/seccion-06/) | [Sección 16](Web_del_aula/seccion-16/) | [Sección 26](Web_del_aula/seccion-26/) |
| [Sección 07](Web_del_aula/seccion-07/) | [Sección 17](Web_del_aula/seccion-17/) | [Sección 27](Web_del_aula/seccion-27/) |
| [Sección 08](Web_del_aula/seccion-08/) | [Sección 18](Web_del_aula/seccion-18/) | [Sección 28](Web_del_aula/seccion-28/) |
| [Sección 09](Web_del_aula/seccion-09/) | [Sección 19](Web_del_aula/seccion-19/) | [Sección 29](Web_del_aula/seccion-29/) |
| [Sección 10](Web_del_aula/seccion-10/) | [Sección 20](Web_del_aula/seccion-20/) | [Sección 30](Web_del_aula/seccion-30/) |

## Trabajar en tu sección

El ejemplo usa `seccion-07`. Sustituye ese nombre por el que te corresponda.

1. **Clona el proyecto.** Copia la dirección HTTPS del botón **Code** de GitHub y úsala en lugar de `URL_DEL_REPO`.

   ```bash
   git clone URL_DEL_REPO web-aula
   cd web-aula
   ```

2. **Crea tu rama desde `main`.** Comprueba con `git status` que estás en tu rama antes de editar.

   ```bash
   git switch -c seccion-07
   git status
   ```

3. **Desarrolla tu web.** Empieza en `seccion-07/index.html`. Guarda las imágenes, los estilos y las páginas adicionales dentro de tu carpeta. Conserva el nombre `index.html` y el enlace de vuelta a la portada para que se pueda navegar en ambos sentidos.

4. **Guarda un avance.** Desde la raíz del proyecto, revisa qué archivos han cambiado y comprueba que todos pertenecen a tu sección. Prepara los cambios y escribe un mensaje que describa lo que has hecho.

   ```bash
   git status
   git diff
   git add .
   git diff --staged
   git commit -m "Añado la portada de mi sección"
   ```

5. **Publica tu rama en GitHub.** La primera vez, usa este comando para vincular tu rama local con la del repositorio remoto.

   ```bash
   git push -u origin seccion-07
   ```

   En las siguientes sesiones, usa `git pull` para traer las novedades de tu rama antes de editar y `git push` para enviar tus nuevos commits.

## Incorporar la web al proyecto común

Cuando lo indique el profesor, abre una **pull request** en GitHub. Selecciona `main` como destino (**base**) y tu rama como origen (**compare**). Describe brevemente tu web y comprueba en **Files changed** que solo aparecen archivos de tu sección.

Al fusionar la pull request, el enlace que ya existe en la portada de `main` abrirá tu web actualizada.


6. **Validadores** 

https://validator.w3.org/nu/

https://jigsaw.w3.org/css-validator/?lang=es

https://validator.w3.org/feed/


## Actualizar tu rama con los cambios de main

Si tu rama se ha quedado desactualizada, guarda primero tus cambios con un commit y ejecuta los siguientes comandos:

```bash
git switch main
git pull origin main
git switch seccion-07
git merge main
git push
```

- `git switch main`: cambia a la rama principal.
- `git pull origin main`: descarga los últimos cambios de `main`.
- `git switch seccion-07`: vuelve a tu rama.
- `git merge main`: incorpora los cambios de `main` a tu rama.
- `git push`: sube tu rama actualizada a GitHub.

Recuerda sustituir `seccion-07` por el nombre de tu rama.



