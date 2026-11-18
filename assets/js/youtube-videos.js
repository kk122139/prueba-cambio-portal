/**
 * Videos públicos de YouTube para las lecciones de cada curso.
 *
 * - La clave de cada curso es el identificador interno de la lección (el mismo que usan
 *   el progreso, los resúmenes y los favoritos), así que reemplazar un video solo
 *   requiere cambiar el ID de YouTube aquí.
 * - Se embeben con youtube-nocookie.com (modo de privacidad mejorada).
 * - Para cambiar un video, reemplaza su ID de YouTube (11 caracteres) en esta lista.
 *   El listado completo para revisión está en docs/videos-youtube.csv.
 */
(function () {
    'use strict';

    const VIDEOS = {
        // Java Básico
        "java-basico": {
            "1K6KbgCSBFYj_q1BC1tq3FNo7e2pHErUj": "izCg40fE6rM", // Intro Java
            "1HlwaQx4wWwDSY9cehN7K9U9TOSs_0bwn": "4WKo13f2Qpc", // Descarga e Instalación del JDK
            "10BIx1tI3unQDBqKm5hGkQO71aaFAO3bv": "IiQCilEgCTA", // Descarga e Instalación del IDE Apache NetBeans
            "1I_Iz8MGO1M82NOrjGAuUtpwFW9-wq1ni": "sjomoAy8isA", // Temas disponibles en IDE Apache NetBeans
            "1Wdqh-BaeH6eLRBHBJD9WYkjZ8VWFg-sK": "PMsTKxeNxGc", // Clásico Hola Mundo
            "1eao2aBX-B10lOoELzR_ubnNjj0ZdUBze": "RiWBpO933L4", // Definir Comentarios
            "1FY52f7FsUSsv35y37CvZxxvEDm_j6AKQ": "VairLlhyn0I", // Imprimir en Pantalla
            "15NjE1ZjwIY5bo_bFfIuadgZMCiJLewgw": "xdy_h1NW2dY", // Eliminar Proyecto
            "1V_AHQSdUM5hz9xRkX4hbWLQFemXM_oWU": "QN7qfMogEXc", // Crear Java Class
            "18wjp4G3xPsC8wnCPk7e8FepBYTLOS9CC": "l2mLP7P3jx4", // Variables y Tipos de datos
            "1MhjYLvhN2YIfo5URFFgkKFioclEuqNeR": "UvphJZYbflM", // Variables y Tipos de datos - parte 2
            "1Cq3VeWg0QC8xcoew67dONRV2mIEH0MPl": "83ZMvWEVy1w", // Operadores Aritméticos
            "1niOCvkciDhv3CqErV2C9Qxmwz_k4bn5g": "4UKL5zAz5j0", // Operadores de Comparación
            "1m2fa6ugZQaiN0liKMB1W3BayeMqdrIEH": "RIeaMwbPqDo", // Operadores Lógicos
            "1UA5kpzG_nxtVM75bErt5V2TUimYP1KHF": "UPeBOM_VOIs", // Operadores de Incremento y Decremento
            "1NmgN_0BCImyDJPAXyzeCTulMUau4c8ya": "n1Tw6sB_6KY", // Operador Condicional
            "1RCa-orA0Pz1IXlz2gN3eZrO8PdzK_6wS": "mDqad7qwUP8", // Concatenación
            "1rwJm4yzKGzIKm4G91YGMp8JrbEg2N_X3": "rEyubWPoSL8", // Entrada de datos por teclado
            "1MUvtto9ZSTYbJnNAicAmU6nF4El3fv9e": "9J3AExF5KPA", // Entrada de datos por teclado - parte 2
            "19wxTBHw5jnG87qLk0hip0ZB9G5YIQjic": "pyxEsN318B4", // Personalizar el IDE Apache NetBeans - Dracula Theme
            "1XVJzMmFNvsrol4CuH_69LcIJinpxJzLk": "AoCyVr3_qvY", // Conversión de tipos de datos - parte 1
            "1DUKp7I4EbE97sZ_L03akAW0R0-a7iiNu": "WGhXvKTSytA", // Conversión de tipos de datos - parte 2
            "1RzcHxy27M1m06x2H_SUGQNpeWV-DsaxT": "iYzWER6sBa4", // Conversión de tipos de datos - parte 3
            "1L_o-mp04CwWiSIm1pCBpG90ilivzEBUn": "KUYbzlIBTsU", // Conversión de tipos de datos - parte 4
            "1LfxMHWTq_sm99QNNQKJqDo1GhsQTkQRx": "IVl2snYt-qI", // Estructura Condicional IF Else
            "1AKb8ctdhtHcWJ0fzN__NDXTqvns862bm": "pwVppK3RgyI", // Estructura Condicional IF Else IF
            "1NLY1PWZoc1JU9RmO8RomDjZcAxmZdQHh": "HEOdd2RnAko", // Estructura Condicional SWITCH
            "1qOUBHuMTTMbWJLSX0HAxdmJoOBq8JYni": "Vl9asbaZFZg", // Estructura Cíclica While
            "1UnBbRlzY2D39Nx0w9ix_c2URLs-dv6Li": "3XrtH4sTKZQ", // Estructura Cíclica Do While
            "18G7ETEn4eSwKeqyusU95NKzLSYo7MvTe": "DekyuyJvkTQ", // Estructura Cíclica For
            "11MIPxnIEajnLUPOGhhdscmqFr0_CFJIN": "w-TZPVyBoUw", // Vectores
            "1yPJcBkHFG_yqeidiBIY59guHxb-qXCix": "dGOG2YmewVM", // Vectores - parte 02
            "1dFr_88LF5dl15h1QpaZ0fB9_Zml9_ZSh": "KZwMRL2q6O8", // Matrices
            "1Vdvjscbje2kiZpjyuZPhuLmVKQFoYoJX": "_L7IxAwEgrY", // Métodos - parte 01
            "1qmr76vmcZB4r-mk7UKYNIpeJShQj2J1e": "MdfDt0rBWEE", // Métodos - parte 02
            "1oqbCP70h-FQ04ZmJWzBFpHtqIQkFaV6u": "d0HrDU1uTDs", // Métodos - parte 03
            "1rCJX8dYWVw91CgNOG2JPiOLzkvKf9qKH": "4C1VZfvR0SM", // Clases - parte 01
            "1vz_fQpNyaszcfIqq59T3e63mBySyNuot": "Cs5ymoNkrX8", // Clases - parte 02
            "1GVMN2mLerLwb5voEDddshYhRzLnqRPVL": "pXX3c8BloY0", // Clases - parte 03 (Final del Curso)
        },
        // Java Spring Boot
        "springboot": {
            "1iyx9e1xhWXWj_5rYn6Afudh5QOTG-wa9": "JD3xsrmnMYQ", // presentación caso uso global curso
            "15woOflNz7S2VDHWgv01fCOofhHEmutIe": "FAZ5p_pDf6A", // Invitación comunidad Discord
            "1PUOxrBHgCljTs4fiEofDYG0KlGKg5mQ4": "yG4tV7WrvWk", // son microservicios evolución estilos arquitecturas
            "1wtOfLwjKQqQJtNeLuSblAbfpc2Ex1Z3z": "KHiwBh7lO2I", // debes hacer este curso, evitar errores otros consejos
            "1CN65oHeDYMy8wF6OTpGPlEKmayUqeTGc": "sQil_MEat3E", // Spring Boot diferencias Spring Framework
            "1QvdB6_yJai7AY5rvHJazKpH_k7bgGMN4": "3vN2R00YUq4", // versión Spring Boot
            "1nrsuDMK5Sk0IS5FBGImtco-sF9jAK1MM": "9yAt3hAJ-vg", // Instalación IDE desarollo configuración plugins
            "1knrTP3urJiAAZb5JwDkT2ekX75fnVrTo": "eLTb-CxYTfc", // Instalar Java configurar JAVA_HOME PATH Windows
            "1FGEeD4q4GFo8SK6Zpvyp3bAXCoBojHVA": "PjzB2Q5Dcas", // Instalar configurar eclipse STS
            "1lNk3901gBHwCj9assD-MQgBNwgGyKAky": "3vN2R00YUq4", // configuracion uso Lombok
            "1cdN5HGu-7_c9PaRUgAoNKsBl6ICvpGEV": "ESMKBumPP1I", // Diseño guiado por dominios arquitectura goblal
            "1NcHuqA8GKMAfAGbpM0viLQ0pJZoehvrX": "qjNNpyKYLLg", // Crear Microservicio spring boot maven desde cero,
            "1lf5cZnbyThL7_JHcm5NK4lT5NokSto8x": "We5izhZBAas", // Comprender estructura fichero pom.xml microservicio
            "1Ss0m6CxbQ3m5_-rYh9fc9VEeUpZoWJlf": "Cm8AOEiE0ZI", // Agregar Persistencia JPA estructura paquetes
            "1Epmd79QIfJfQf1mWSgtiD2jS7QqOtz1m": "KHiwBh7lO2I", // Agregar API
            "1gvYYofh0gVWwiz0MeM9gGyWJJAa0frFY": "8X2acANBuLk", // Reconfigurar lombok (@Data) corregir errores getters
            "132kHn2NJDzkuFhBfUhQpMHWHC9X3NRsW": "xZZIIxtdckA", // Añadir Swagger facilitar pruebas API Rest probar
            "12CeEnhLZTopTjNFBn7GfzZQcO6lTrxoZ": "8jv0OU3eZ3o", // Activar desactivar swagger recomendaciones descargar
            "1X2oqvbDs1LtFk1o7hZNorHSvtXKfHyHy": "3fIG3DTxf8c", // Planificar estructura repositorio código varios
            "1Lo2hWLH0G0JsmRiwob4rByxxoRP2497v": "JElcKeh9a5A", // Starters spring boot estructura estándar proyecto
            "1ODlwikGPTr8Xu1QoM2wdw2E074V8MTbx": "qcE4A81OAI0", // Configurar puertos jecutar multiples microservicios
            "13N15LbMpcmSYPBaggTdJqsLQBSmGorCn": "DG9B2w-N42s", // Crear módulos repositorio código projectos tipo POM
            "1drjfLy3Bgzo2QcGD60m-5JpFTFxFQCT9": "z9y8roL0f5M", // Definir dependecias
            "1-9cUbgHCXnno3sJcMCn-UQ1tVh-l6ATO": "C_6DqxKbGM8", // Refactorizar módulos business infraestructura
            "1HMwBh5e07fG9RCRWBZD7h913gBbHTo2U": "yE_0DGyWPv0", // Heredar configuración POM.xml padre microservicio
            "1XkeOTjPeUtJRQ9tCED80NvqOPu_hYZs6": "T2rBkbT50TE", // caso estudio comunicación microservicios
            "1DLY4AOLxEt4y1vr2D_DEzdx89S3Hx5v6": "V4ClP2wze9g", // Probar comunicación Customer Product
            "1f-zJNh9PNMOhCQqXuJmqOk6O7gfGd22B": "OxGr2eB911s", // Revisar comentar microservicio transacciones
            "1OttEPQaZ2ZLzYLN6X7dwuas4xDumR0Rf": "p8YFmYRzfGc", // Prueba funcional E2E comunicación customer producto
            "1wCqdhM6ArhuxjuCaSMUGxliMPoGH3_D0": "Ptjr7K8YsBg", // Crear microservicio catálogo productos agregarlo al
            "1EkB9EPihBIwJO7Mrz9vpmMypDlngakyI": "wOQOGZO0A8Q", // Crear relación cliente muchos productos JPA
            "1CGf44ZXLm-JF-pCm8aynTUXezv7zCiVr": "-OoCzQPjwIw", // Revisión final refactorización prueba funcional
            "137ghuQ_tC4QtGca65R-rtE_-4VVoC-os": "spMIGVcJPuw", // Modificar método guardar customer persistir productos
            "1DSlXGF2eZcNBFWv-cUjkAySsaIN342sr": "L72gAlpEOoA", // comparten datos se comunican microservicios
            "1Z0FeftRX3x91qysoi1-xeE4JCv5o1S5I": "zWWrgimOSpI", // Configuración cliente reactivo Webclien cliente REST
            "1mHudye845rXkSu2BOZ7IsTgFwPrGp4Wn": "YqlxKOY2QmY", // Consumir API REST
            "1DoYwpcnjxQckIT1vlDosuYCRZX51aVr5": "dONLBOuxCcU", // Crear método API customer consultar cliente sus
            "1ZMpaZElAqyo1GR5u2NnGz_k25fzl5U1w": "kpBIDlVRsQw", // microservicios van mas allá desarrollo, spring cloud
            "16f5cOaXqH__Jttpb2aT_Ca8jsRgH-0SX": "aOR5iNd4ETY", // Cambiar perfiles propiedades sin recopilar
            "1U35cCFrU3MemmwVSJV-D_ULiqrb9Q5z4": "pzxtXifloSE", // Registro discovery eureka
            "1qaVQFWTvGIteQiAzy5jTBQPomV1NPTWe": "pzTwZjQfwqs", // Crear configurar servidor registro discovery eureka
            "1osdTMA9e6Z7rtiq-_lHRCAq1Hm5LEE5b": "q5Qsj8ogeqU", // Registrar microservicio cliente servidor registry
            "1fEdxx4IEi5t1Hv1HLf4AiS-5sMg5JnE-": "aJKz-KHv80s", // Agregar configurar Actuator consultar métricas
            "1rK_VqWn7gjzRIpuVEnpzYXJbrwCk61Tb": "owZl_sgGLYs", // Descubrir servicios por nombre servidor Registro
            "127Dd4_hpVX1Vr2QLoCY1oeX6O2y_FdHp": "eXvhZhQz5Es", // Balanceador carga cliente Spring cloud LoadBalancer
            "1yn5verohfdUI8CDIqrGjemuF2ax-VZw2": "pdpGf5_jfn8", // Uso perfiles administrar configuración por entornos
            "18QYXyjaxZiq8owLDu7vB3UUm6JbLQ3f4": "_DeqtHaap_k", // Escribir fichero propiedades perfil local desarrollo
            "1yJAPunqhdzM2ilJdCrNAUiNUqyui8JwP": "WSGs9fbmK1E", // Escribir fichero propiedades yaml perfil producción
            "1CmVDoGoqo81pkMdD3HkHx5X0QeodKVDh": "4tCNssObNuw", // Spring Cloud
            "1F78PverEUqT6iJaBubI7AVq7Xt4crYDK": "fqdNwd378jI", // Crear repositorio git datasource servidor
            "1fIsV0INX6sXDzDnEDiUMMX-26ScZkiSG": "JJYxFcKfcks", // Configurar spring cloud springconfig cliente todos
            "12OYSlSc_56T7_CJpkpITcweRuExKFWP2": "BRtPNl0aBkA", // Importar configuración externa desde springCofig
            "126WS2XwthAzipuuCpu7IQECaSgYt0FY3": "QYBiJfsx8lk", // Indicar ruta repositorio git al jar springCofig
            "13ruTMxTr0-gUzcWyLje2RK5g34sFm9Wj": "q7WA7y-9Fjg", // Observando sus microservicios con Spring Admin
            "1HOcOu2yYDmy6DlefmEaZJ5Aej001J2_l": "gV4c2AjLxDk", // Crear servidor observabilidad Spring Boot Spring
            "1MI9IfRxZL3W88oVz-NmANCHoP2E-GvrV": "8X2acANBuLk", // Instrumentar microservicios clientes Spring Admin
            "1bmuUWAluNK3yxgy5COxqRa1W2CrKxlTt": "8X2acANBuLk", // Conectar servidor observabilidad Eureka descubrir
            "1-BcMPApwqF2YyiFJJ99VvyZqz1lmX6VM": "HFl2dzhVuUo", // Descubrir microservicios desde servidor registry and
            "1aJkrgg_bYl_0sbVgpjCE4K6BWmomxcG6": "8X2acANBuLk", // APIS corazón potencia comunicación aplicaciones
            "11Le4Cw0mP2m9fKd3KOpsRyhJB-P5C3H_": "5KoHGt7DNCE", // Excepciones personalizadas manejar reglas
            "1EpAm63itJu3wMq931u2W0tW6HrVciC8O": "Ef2Y0YsQJCE", // Validación respuestas HTTP excepciones al consumir
            "1v93cEQRGTBH4xMzuAGf08sX7kllH9rsQ": "SYt8fy-kxh4", // Overview Transacciones distribuidas
            "1FsxgYGDNbfe0jTbd5eHtWJ-kkR4-cXBu": "8X2acANBuLk", // Anatomía APIs aspectos mínimos diseño antes
            "1FLvFj9p9gWqyYN0X462WCQ8iXUPpiojZ": "SUfYMpWXJ7g", // Codificar versionado API recurso microservicio
            "1viXp_Vx0dwimJxEwdRFsScMEvJpWRoyL": "SiWCtfPR_Ho", // Codigos respuesta estandar APIs customer 200 OK
            "1oSVqwqfWerMBK5-HwK-kIxjtKR22tOM9": "DSOi2Hs80Co", // Códigos HTTP estandarizar APIs
            "1vW1Ld7YsxlaNr1JmeXs612syGx2VqxOB": "SI7O81GMG2A", // Manejo standard excepciones orientación Aspectos
            "1ozglivX8szcOoSCMh_CtDeIA7c-uXltk": "V93Mw6E-gio", // Crear clase estandarizada manejar respuesta
            "1Q8UbNR9sZqJ_PJNqe0oNmzTmwzOorNfk": "8X2acANBuLk", // Codificar manejador excepciones siguiendo patron
            "1djqwNiBJIqw1dbHUplclOV1ehK3uQdEa": "8X2acANBuLk", // Crear capa intermedia manejo lógica validaciones
            "1b1ZN2M4lG2dW1xoiRZiK4A10EOpz-2jY": "8X2acANBuLk", // Arquitectura Interna microservicio comprender Swagger
            "1PGcA5wlxk0KHfRQR2ZN8H4pUIodS7DjG": "LsD89_f9vjE", // Configuración swagger spring docs OpenAPi usando
            "1DgUFiMhX52a-qR_j9kxjdN44RJ63jP8a": "gBaCpsqsWfY", // Documentar clase entidad sus atributos swagger
            "1Yn2_FyjZ0DTYVHWSAAuf69v1aUZPIqNH": "Sntu8d-_7wg", // Documentar API sus métodos swagger standar OpenAPI
            "1ul1L_dtOhwT7hmHVypQRGYd0RJEUySM6": "1EXOmRUNzRY", // Crear modelos Request Response separar capas API
            "1qjel8BwJy7e70EAtlTVuqw2o_wY3gqrN": "df7cBasFjww", // Agregar configurar libreria mapeo automático
            "1BHN8wxqOwYYsSii0bXe1SM_soadznWEX": "8X2acANBuLk", // Crear Mappers MapStruct Mapeo automático modelos
            "1tE1vYZvMuv_qaL35sKvle965d8TuqYYJ": "EWd3_I4X32g", // Refactorizar API (Controller) utilice modelos Request
            "1aoA8vc79xSh-1uOUbzBzJ4LrkHT2-ayh": "KQDTtvZMS9c", // Explicación proceso serialización deserialización
            "1J07DONR2VZT7DbMOtUTtZ6qZGcD_b-4W": "8ZAz7p9DpIU", // Spring Security, seguridad Front Back
            "1aZBhY-uQPgRbe6aFAQh2vv9diFPe3fyy": "2BSOri5JrXk", // Restriciciones tecnicas ataques mínimas se deben
            "1WKk1SI4GUKcq6U6TRXFKUYanUdbZL5Yu": "mEkT6YONY60", // Configuración autenticación básica usuario contraseña
            "1fBzbRM4E3IpDAkXIKJiUwF9nuOb0D8q-": "8X2acANBuLk", // Restricción permisos métodos POST CSRF resolverlo
            "1srz4mcSjzgCmLeKPwLzbqPNlX6IrH9x1": "GeAvqKqClsw", // Configuración avanzada seguridad
            "1josLXWkOuw59Lhue-C5gCyCHuG4q5jZs": "zGCjxCqxVY4", // Configuración orígenes cruzados (CORS)
            "1Z1GFF-hidH8oRTyL2RmCBfRx8MSfz-vH": "KG8UOMVsvZ0", // enviar Header Authorization peticiones al API usando
            "1Zq07Ih-vJ1xCAADsTWfnMIARmjfGUf5a": "KVjEEGe6-bk", // Alternativas web modernas Frontend
            "1QzV2j6X05h-UKuHD9X8B06JGcSNLQo93": "8X2acANBuLk", // Plugin maven spotify automatizar construcción
            "1KaxTKXn0ociZohlr0lZHO7xwE8K-I0Xj": "aaTWiVD8mro", // Construir orquestación docker compose usando
            "1JfivZb834E99y1lAdytI_NKoLv84zRDJ": "pu379EL1kEI", // Crear base datos postgres persistir información
            "19dNRmrMcPr6k15D-CpXEWN_YegoCEmGW": "oR0nBx5C9DM", // Administrar orquestación base datos docker compose
            "1hmVtST49S8IzXrMc13V0xIiBvt1f-67L": "8X2acANBuLk", // Enfoque APIFirst generar módulos Angular
            "1NL-vLaPIiymFM9gsCXTD5Fs6ZOR9_c-s": "GwQWPLY4fpk", // Descargar ejecutar App Angular comprender consumir
            "1wzbT_hZDzJ50RykNZOkexGibcXoKrLkk": "8X2acANBuLk", // se empaquetan Microservicios contenedores se unen al
            "1m9W7v9mRjk7GCz0LmSTqt5dAsmTYjlh4": "vLMaFRgZjM0", // son contenedores porque son tan relevantes mundo TI
            "1TLLon7a1wFUhjUDNZL_tp91hQAKgAUMZ": "DwWkjEwsI4Q", // Video apoyo Instalar docker desktop usas windows 10
            "1gkfkFrgc6wB-rP8SQtEB3mXKafQP2lzI": "TPGTrXhtWMc", // Escribir imágenes Docker Dockerfile usando
            "1V3EtzLPlOKndboldfWd-5ZAuYDilw4DL": "cMXTd6PoFpo", // Compilar imágenes docker
            "1MaJbPZNJEkkca_zP1sIYCfpNXdF8aRSY": "WlAshMAdPW8", // Construir contenedores docker comandos básicos
            "1vJM8Xof1AL9G0wL-0WPC6LPS869X0DeI": "PcoeGzGomqs", // diagrama arquitectura solución parte seguridad
            "1MOw9vW7IYG2Q3S3CHB_5aP4Fgq2CN5SQ": "8X2acANBuLk", // Conectar apigateway eureka usar puertos aleatorios
            "1gdq49nkSIBsB2F6m_IF761pRLNuRb2li": "8X2acANBuLk", // Dockerizar API gateway prueba e2e puertos aleatorios
            "1W4PCY51pIadrRlFKfWg0kIvSVMcd50Vt": "8X2acANBuLk", // consiste proxy inverso principales funcionalidades
            "1I-ajBCtG1scuaNriW7FlJKflTMctkPZD": "16fgzklcF7Y", // Patrones implementar proxy inverso Service Mesh API
            "1p_K_u2udNVvgZwuo9e4vyCpNsSVf2Uti": "I7IuL1rx9_M", // Arquitectura de un APIGateway
            "18rUbA25IW4SG_LDAftYrpQsFYxqq7yVV": "ecuEkmFs5Vk", // Arquitectura Service Mesh API Gateway banco
            "1nSmTmW2YCjLYwWcxM0g2tZ59Yack7MBB": "8X2acANBuLk", // Codificación Crear microservicio APIGateway incluirlo
            "1MkqVAEvFqFyNwXMQJ_Yhmcn9HC_-wY2A": "iQ9ZMRH4u2I", // Codificación Agregar configuración prefilter
            "1gBZaf7AYQoeEhETBpwXAPgU3JBymdwnE": "lJTTlt6Jbac", // Codificación Resolver conflictos de dependecias
            "1jxi8VED5UNbbkaX0ZRu6chh3lZQS1Wfj": "t0D4OPcugyI", // Codificación Iniciar eureka
            "1X34MkaiOensgGsm7wORd1B5jjXRF9xwA": "HycJwRUipwE", // Keycloak Arquitectura flujo acceso seguridad api
            "1J_SoC6q8_rvbo15BEWmDI7gi3ezPXgKi": "8X2acANBuLk", // Enrutamiento Configurar filtro personalizado
            "1KNgXU9tN-HppLqmdAFuY3bTUSMrvls1U": "Gx4iBLKLVHk", // Enrutamiento Prueba recomendaciones seguridad api
            "1mE7M2_rbBnMgBNA9WcttCkJZM4W4Gam6": "b4koVYp2FE8", // Enrutamiento Añadir tercer microservicio al filtro
            "1QUSpd9xEOOm8A8vGiW6Xg2PvcBQvwlYm": "zR3igUft1KA", // es OAuth2, Single Sign On, Roles flujo OAuth2
            "165e27SPjUgu4peL7HOXwEAvw65tYEQsK": "vmEWywGzWbA", // Instalación del Keycloak y configuración inicial
            "18ml86WvyUwqQoHBvh43cdDZOKiUV6AX_": "Ppkys9dKadA", // Definicion Realms, Roles, Usuarios Clientes keycloak
            "1K1lRfEBtFO-Kze2DTYJmHm7b-Dpog2yx": "KpITcN7O53Y", // Obtener token mediante API keycloak desde Postman
            "1tjTfW6-cdvmcE-oBsBwZlK86FVaN98wc": "8X2acANBuLk", // Crear microservicio adaptador comunicarse keycloak
            "1zOeQNpTLGoohYi9OfR9TiEREdwnF8Gde": "8X2acANBuLk", // Dockerizar probar adaptador keycloak, obtener roles
            "1sVdN14_HOrHcN-WSWq9P3zqBYoywNKe-": "b4koVYp2FE8", // Enrutamiento Configurar filtro personalizado APi
            "1TF1aTPlYYFpZioDhnxOMt3gAaAH6eiTO": "8X2acANBuLk", // Enrutamiento Comprobar validez Authorization header
            "1p_CUQsOOF6FTE23xr3Bmnmqxp3yqXuJK": "cDu78ja1Qps", // Upgrade Java, escoger versión correcta JDK
            "1CDDfhCtuQyk5lfGx1fqNsof9zdjh55Nk": "qjmQbEHynmA", // Actualizar Java correctamente cada proyecto resolver
            "1fgio8nt4DIXx7BDUfQrxOG_KKR91FOLm": "8X2acANBuLk", // Actualizar lombok si subes la version del JDK
            "1fsUEDDF27Lhl9iU7GimzvC53xJT2JN2R": "Ha_RYzPNncU", // Cierre del curso
        },
        // Apigee X
        "apigee": {
            "1Ih5VB3GALGDufqR_FkRcWQKA1M5uP87U": "4jxAcZdeZqk", // Introducción
            "18tQEZbNtY2oAWhfd32jXU7vp5yGMEPct": "EenRpiib-Ys", // Creación cuenta Gmail (Saltar caso tener)
            "1BCRLMiAQoTM4sNgd_IH6HIQZyXpRjEOX": "KtbtGlh_lys", // Creación de cuenta en Google Cloud Platform
            "1mbamFKI4MhNeNwYnQFF_EAT5se4wkl5h": "FKQZLRtKhwY", // Descripción general de la arquitectura de Apigee X
            "1SA1GT4QyGUOnO7gb3ky7IzUCkLMBRZ8h": "xivUESjOhos", // Aprovisionando tu Organización Apigee X Google Cloud
            "1NbL7qEcE_fryfM-zs8uWzyXrKrkqBnud": "xZ6DYaSZ4WI", // Eliminar Apigee X de prueba
            "1G9SdMJR6tbTcgwwom6xRldSDNIMb4IgG": "Bbs3dwPVix4", // Exploremos la UI de Apigee X
            "1JroHZyI2xjJq4rRfTpl-I_O1-RM_TshE": "1y5KaKE-BHQ", // Que es un API proxy
            "1fC0EVLegqm3YiutpXhchgX-WA1Efsn_k": "79eUi6toj2c", // Creando nuestro primer API proxy
            "1xHPYc5PT1D7cB72C0A0OndN_jAzibDPQ": "t_E2_xs6Nns", // Conociendo el Apigee API
            "1oNx9EGpKS7F62p2Yptal1TI4nLziHR8Z": "zF0ImOPuIps", // Organizaciones de Apigee X
            "1Gx35tq5FZs5eItrNNEmaLmN_NwP677ZH": "u2Ms34GE14U", // Generando un access token para consumir el Apigee API
            "1-G28-wDfEcRKYsA-_TLlmx6BDyEtBSoL": "vRdV9IpG35A", // Configuración de environments y environment groups
            "10RQWaV4d4K8so0l6VoWTT6wiv5pczYfd": "dq6iXEOMcm8", // Load balancing y environments
            "1FSZzIUnaQAA1_xrIEYqhGQOcnN4P94jf": "d_1IgSnybNs", // Configurando frontend para ambiente productivo
            "1eVTWpIUCdRIs-uyECwd3zB3LuiPPzFwu": "Xp082-PdM3k", // Solventando limite de ambientes en org trial
            "1EAIYtmUrey3CLhVdw5wVENgm-Yay2H9A": "O_xCDsFysgY", // Apigee flows
            "1CCI5tauB11pTc2hG3rIBQfUMRZPRW3Zk": "Dy1mR5oB3iQ", // Políticas y sus tipos
            "1z-f14iHBva6vASMefuOxfeNSK1SElolJ": "85Qc0uteaIk", // Agregando políticas nuestro API proxy (Extract)
            "1ZlTKX-LBOsnmcVKwsHT1uXKe65Cad1GL": "njEv7LTT190", // Xml to Json
            "1lAUWZ2INnl24c66w5ai_rKWZKB_mOMS7": "j719pLh76vg", // Service callout y Json to Xml
            "19RQ_-4t7bWqChNROzP8-SmO5-oucKH1V": "2rW9f38T3_I", // Usuarios y roles en Apígee
            "1MOsuyLZOhnbnVQ3Fyqec3WB0XL21u3LZ": "kil11uZ7ttY", // Target servers
            "1XnCXnArmCbbEUYUNrTpeZEg2g7jg4_ZV": "IBYmHIpBgpU", // Key value Maps
            "1dN3IHoul_MrEHaCMpqRHKvuRyTqlAgje": "KtbtGlh_lys", // Administración de KVMs
            "1AlAvtcI0t_aro7KJI0TBAMDyPjgKfDw7": "YGnGHs2bLAY", // KVM Operation policy
            "14kya4dyewhNdqH7zdkZ3jkoRkkocDk3e": "CStc1YXyBDE", // Laboratorio 1
            "18LXSYAbzGac3yQm4ofgLQrMoGGOEtoN8": "GcVtElYa17s", // Explicando es API Product, developer App Apigee X
            "1iDk-VuG--ZMX0uBBOmDPZQw0kMHADBn9": "2bDeH3C23Hc", // Creando nuestro primer Developer en Apigee X
            "1qwzw9a_w7HFu4xeERE4MfHSu6uKFqNCT": "MK3Xo9Dbvac", // Creando nuestro primer API Product en Apigee X
            "1GZ4rtOtqFQ9cqzZR-AP3FtswMvzld1Pn": "PGGHVxaN3N0", // Creando nuestra primera App en Apigee X
            "1_L42Cvmmxb-_4EG0ZsYbOL3vSwiK4uVQ": "w7HgqhuJ7Og", // Protegiendo nuestro API proxy usando política
            "1FvsF7qy9-dL_yQKgPOPK_PgYa5HsglFd": "E5UW9J5DQPc", // Quota policy
            "1WdN1JHKY_NujsViG4NgCfVliBNJDrGxh": "oGhBQBhtUD8", // Introducción
            "1xFL95FvSXGw2CEw0RLMW_88G_s52qciG": "Of2O9yjIW0o", // Creación de cuenta en rapidapi.com
            "1vTQV6Nk2HGmWM1py42AdTh5D8aOnUY_x": "sS5EVb3fh0I", // Creación de KVM y entrada para el Apikey
            "1hoshR69TI_lZTbasnZ5Ll-5cdPLcnQ67": "t-szYp53mnQ", // Creación del proxy y preparación del request
            "1RLUZTdBXtzsiy7J7ogsc48biIeFNtJlf": "rAIjy0ORvCM", // Configuración del cache
            "1u2BaLvr3oFA7bVpssy_b1j0YwLGw8IcO": "5yD6yk87ENU", // Personalizando la respuesta del API
            "1DXK3K8RxIVpjI6kwPPfVC2oC9JaPI7z_": "vvNXFMf89zQ", // Resultado del caso de uso
            "1ZrslD6L6BDfFMmAHUksGauaJcyz00Bpn": "uPyiRiSxU7Q", // Política BasicAuthentication
            "14AKq_XaSsrk1p9rqBYIyIDD2uYwhvSli": "K1HqK4lFhgo", // Política JSONThreatProtection
            "12L0_-CWa1NmqPMknRDXvcd4yKvrkLWPB": "I-2y_0gCDXM", // Política de SpikeArrest
            "1JrMtKNEhbxvXk6SfzHtNH3XA5FEfw_Tz": "8DWRIPuJxvk", // Oauth 2.0 Client credentials flow
            "18exfgdXZRpA1FZLYZrqqvHjVmQUvhM5E": "7Ujn1aavmpo", // Oauth 2.0 Creación de proxy de Oauth
            "1XWnXNm-JITeR9kN73OoPA85QhtdpYlOj": "CLdMvROswws", // Verificación de Access Token
            "10TMzpJB7-uXB5zxfIQ6dPSVbuV8D4SME": "ZkK6igVshkk", // Sharedflow de seguridad
            "1TCcqUg61YedwZflbjO6tP5XGLzrP_gnY": "OjWraDH65yo", // Service account para Cloud Logging
            "15rzjf8se78jLzlvSmkh3u-hux7UUT63Q": "y3woFmTgLns", // Sharedflow para logs usando Cloud Logging
            "1B9jYx0gCMO91q8jYs8yyorbRH6LNblEU": "Q9HZ9AJn2xY", // Flowhooks
            "1xEaO7Cor7bHyMIfyVDKdNl-_W0vneZIb": "6zAOF2fIZt0", // Fin del curso
        },
        // Angular
        "angular": {
            "18VUuceytfaGMGRtamA9SBZs2j0niz6In": "4PYwCI1LFqs", // Introducción
            "1o_0h_WtVmGy0reLuKjvY248V4oEJtS7Q": "KAilbRX96-E", // ¿Cómo funciona el curso
            "1QEcs7zKNu4e6NePqErZbS_NvVamJkoBY": "Day2L25Jalc", // Instalaciones recomendadas
            "1py-mc1HRJZjOsPqqjHkJah4-TVlEWzNt": "kCATxUtogrY", // Hoja de atajos - Recomendaciones
            "1IpigYVAVxh_6YJSafbWfvNZ5uzdgUnuY": "NYkXSClmaQg", // Introducción
            "1B3u3Q1pT2AzpMIq02RTWRaoeIPda_x3k": "rqStlBVxowg", // ¿Qué es TypeScript ¿Por qué Angular lo usa
            "1yuCNR5M-ShWQBvpwjaclAQ8M75hq8Uo3": "A0PqHL3tlho", // 10 Mitos y realidades de Angular
            "1g1SGBAJt5YdEBoXQhMTbzsFWPW9ioKT3": "f7unUpshmpA", // Introducción
            "1NwztJDjRahjWvctHwexmVfkJCTzs6wVV": "rSEFTQwpmnQ", // Inicio de proyecto - Bases de TypeScript
            "1HqHLznzJB5U3_bjVNJSVdppdYjDLdhOK": "4GdxKKfCLp8", // Tipos básicos y conceptos generales
            "1xuwYZ90e3PeQDiTxnEOQFiZ21D6y9t7s": "UZ2XzZoERyk", // Objetos, arreglos e interfaces
            "11i-Awg8st00N0EryhUpTm2JAaCIxM166": "mE7J35Oq6Nc", // Funciones básicas
            "1vdgGfDmW3O8AFOV3QwX6U-qL6Ym1o3SR": "VzENvJMDPHU", // Funciones con objetos como argumentos
            "1qvtRvea2ScBjmKnScFEklD3Cche-3P8D": "n5gLecpptio", // Tarea sobre objetos e interfaces
            "1wnIVsLe_LHnGHJR49bsTk6TJ95VEEXmf": "Fa1DkePLo7k", // Desestructuración de Objetos
            "1mps4y_-U86P-QUpzT7ZCMXm3SEiWQ6Bq": "A-nPskCzKKs", // Desestructuración de Arreglos
            "1Szm-lt8AzOH3Q0a5ywfdF_Ps6CgvTtB6": "w5KQDR8OeeM", // Desestructuración de Argumentos
            "1eXN9dSkYJCDEm4HavkZk_BqeI0ZjQXpg": "GYZ_zt1SK14", // Resolución de la tarea - Desestructuración
            "1d8r7uqPu452GpcNdq5Fo-sxt5QzQviCt": "XeAnJrWq1mw", // Importaciones y exportaciones
            "1GPBl_Es7i6iJTHSXnrEzyK9JkNDSTUr9": "wkD8RQr9Evw", // Clases básicas
            "1FAGzjZlWfi0dfF2b6XodkMaf5g3FjdE5": "46YaqAhjkN8", // Constructor de una clase
            "17GC7Jd_nSlQvMkiw7zlsoLVmqHtG9NkS": "4N8P_4GXsjA", // Extender una clase
            "1u_IOuv0q_o3wNsE7fVmRqLutbsxdUrrs": "SI7O81GMG2A", // Priorizar composición sobre herencia
            "1ophEee_MVwpXNvdr8v1cwgx3F_y_fx7j": "Lw-3QXS-LEs", // Genéricos
            "16x98BVGBashwEc6l4PaoMyMywE21G8IX": "EKi3k5MutuY", // Decoradores
            "1kA5l0A7dCRHuet8VkOKWk_fgKC7QoJaK": "YxqdTIjCXXg", // Encadenamiento opcional
            "1Kf1KWU48kLr1F2TguLDhCek1r3qjEyzz": "V7lCii-vEog", // Introducción
            "16bz2pcNupNgrlZRX-10TtGpwJ5j241R3": "0hgDZOxLiQQ", // Introducción a Angular
            "1C7Af6WkLDw8orB_ZyA1b7FHJtdjGGxVn": "87zXnQ7yDI4", // Primer proyecto en Angular
            "1N5Jvx9zl9HlqpL5gJNsMc6AMiLZ32eOi": "m2TIAtl2w8g", // Explicación de archivos y directorios
            "1FIVijltRwuPckIhwzSFj7xw9zwKUFguJ": "gUw1b1BjteI", // Explicación del directorio SRC
            "1-1FKVgtWZYowMnL1RWfjfAbgpZur74ll": "RKWbxZf9Vd0", // Counter Page - Componente
            "1ePmJF5E5IyFGHeUDz77h55vEK5ueFsNN": "nlL6aYU-l_w", // Tarea - Separar template de la lógica
            "10EpvZ3US7oM0FiKaBDdhj3xcXS2ni66g": "fcm_PmQ-nfY", // Señales
            "1ZUCSbyan0gWx24F6gcV0AKNVpaPsQ1BM": "7AsPOU7cOS4", // Zoneless Angular
            "1Z_3ct4D0-Xwq2cxxrp2Q084sg6yGgs34": "t4_I5NwQsU0", // Tarea - Reforzar lo aprendido hasta el momento
            "1_hpQUzLd_M_5oSv1jttfzMx0ustykpMe": "5LrkiWIFuF0", // Solución a la tarea
            "1_DseN69QOCwuBTlT6-I587hpTscBqBqk": "_jqPpmaroNY", // Señales computadas - Readonly Signals
            "19mrs15Y3PbK-WBtWkYiJM0t6dOZ4GCRP": "j5SXsu_Xr6k", // Resumen de lo aprendido
            "1IKh0tL6yorWXXge3QKu-BYOYmRvTco8k": "AS-sfXfJC7M", // Introducción
            "1_9pctO0CIIwSXnYn-nkFopPMQ8DY2XEu": "PYLjaK1sKrI", // Continuación de proyecto
            "1jcZlTifpU6mCiCP0DAGk_Fw0LXcegJ0Q": "Oj5RXHPCXxE", // RouterLink
            "1CLDYUPxlszpQ2y8q_VCbcI6RH5zfMNoG": "Kxj1uCGgDTI", // RouterLink Active
            "17XNzQBu0I5VtxVluhjPEY4cdsRCVb_jL": "xW4QBVYns48", // Tarea - Preparación de página
            "1D3wmKFo7RXZCizUfn6V2RgzciRC_vKq_": "6yWSbsw4XvI", // @for - Realizar iteraciones de elementos
            "17k5px-_iUKVybVzNiztD4Hwv_CGuIJIa": "d75V6zLbK1I", // ngClass - Clases de CSS de forma condicional
            "1TB2p7VzXKxOQ4TixX7IEmcsJX3_h1qPP": "2xT8auE8RLA", // @if - Mostrar elementos de forma condicional
            "1IHUP56--TbxDQvKEgkQtwe6ZpF9WGrjZ": "f2kA2gAHpNY", // Inputs - Agregar personaje
            "1q46KbCf0vnj0NYZPG0JJOIrgXUQjqhln": "9rkpGkxmfPQ", // Solución a la tarea
            "12ldrvRAVxxpgU2aLQLyZXfidSJ1BbLj7": "i8pjYedw5C0", // Preparación de una nueva página
            "1QFDVNdsJW5sRtlBiqBQMMfVwQ1wL-_j8": "1z6cYIYqypk", // Función input - Comunicación entre componentes
            "1Y2al6ZKQnM0gEGL4jq19z0VWXzlxO4xx": "qqxxon6l0SQ", // Tarea - Signal Inputs y creación de componentes
            "1SlziaGrGx3BHqxtetEa_jgmnD_MiYtHH": "M6_e-3ZtNDM", // Output - Emitir valores
            "1qpMfQgDC0Mxs77Ti4JLn1GnYqwEXykIN": "ipdC8xo_o3c", // Servicios en Angular
            "1SLPXT8MSzirZ9R1btwmhc45aUTDNhTS1": "vsVWZ8X2nnA", // Efectos y LocalStorage
            "1IIivdtZALJmjxB_tX78j4qPtKEtxGtML": "4i5vZnWiNt0", // LinkedSignal - Cargar del LocalStorage
            "1PcnhdF0nH_cxfQSWPUtYVZUAFvQbfffC": "SR5phrIym9w", // Despliegues y HashRouter
            "1p_WV-3MaglS3WJfGPK1n_8k1B9h0Zic4": "fXpMiweCC_o", // Introducción
            "1ggdIZgY5X-Iv8Cb0h09VP4zzL-AmLI3d": "YRlonr4JQwE", // Demostración
            "1-cbVqdSAdj5f9xbuQirQYfFZx1TYEG1A": "IZq52L0b0aY", // Inicio de proyecto - GifsApp
            "1kitnWPEUjAs_y5LWWDWNvak_WeOqVCuX": "bdsdGOixqc0", // Pensemos en componentes
            "1VtP2aJo_z640h_XX-Ut_Jg-c8MKVmY3D": "cEiosK17B1g", // Rutas Hijas
            "1yLOdXEnnGmXL2WPESttQhk8O5E8EQuEq": "e105aX5il7M", // Componentes para el menú lateral
            "1NXfkebIgS_uGRgjaLcxPNXi77m1Xbxfd": "uisOqfSf1h8", // RouterLinks - Desde componentes hijos
            "1v6J4CsOzyG4CqXFFtjMbl-jQRr-L-sET": "1PFxPw5tB7Q", // Angular Environments y Path Alias
            "14-8MWpladzOcMkbvfoBcDqZIxam6j3mx": "Q7QVNQmJoXY", // Mostrar imágenes de relleno
            "1JkAO09b0FkucvvCeeqTU_66KhsHyUAIX": "L9hCiAF2EQo", // Tarea - input de imágenes
            "1xK-uFqVotlwh_MOienJixrYIT7ZRQwj-": "jxtyHHawG2M", // Introducción
            "1mks0rf92kq62JVJjHUyJvrvsGO13SsFu": "VRpGCahthcA", // Demostración
            "1-h38_CjiUYqlkjboZLyve5bJ5qaxVmW4": "5s_knxIVZx4", // Continuación de aplicación
            "1b3DOYygi1vkYgJzwLm9aqB6CBzSX9vG0": "9JR2CPSlO0A", // Giphy API - Servicio de Gifs
            "1zanzRz_BELrTBUKJ2alNrP9DoFXgfPU9": "K6nokOf0EVQ", // GifService - Interfaces
            "19Gj836ciEPqSWvxr7SFKkDd3LCE4HXh8": "XmGa52Ym9Q8", // Petición HTTP GET
            "1lw3_N8McHJbjiwbgoyhogWkPZux9YTBi": "8KlC0WRrd7I", // Mostrar Gifs en pantalla
            "1M9sG0KINP7ap411dtKY-9XkpOjyH9Hnp": "-B_AXBdHl6w", // Diseño de pantalla - Buscador de Gifs
            "1CeWLV4-n_2oElRWmNn3Ky1vnZXDcXvJl": "9HQr0Qwkz10", // Mostrar resultados de búsqueda
            "13G3TkrdxiCJEJ-ULWahJEahbxTGa96qI": "cHiF2956QKA", // Historial y Caché de búsqueda
            "1g-x6ASz_aKEJvndHiywrOL_IYCIjBc2B": "Ozm4VOgYIQE", // Argumentos dinámicos por URL
            "1Y2i6xmGn3Q9IcYnL4tIh_6mHFzMn3Rbf": "n3mQF8eT20Q", // Mostrar historial de búsqueda
            "1w83nlClEiseX28Rr6W3LAyVu9OMyTj7k": "iTkpxgWEuJg", // LocalStorage - Mantener el historial
            "1JVlW_2HY7ZahN2TBiTo4JyWOReJo7KXN": "xJa6vkVsNBo", // Introducción
            "1UxBLeu8abqtODOtCjzZ1aDkREG3JiMO_": "fId4N0mAYAk", // Demostración
            "1jigT3JV2OOZdy-k1yRL1WZvPnkceKBlS": "Y6x4OwQuN-U", // Continuación de aplicación
            "1qKL_UUyVSnpQR9NitqDe03Sh__24je2y": "3FQw8O5bC3k", // Diseño Masonry
            "1zQ9HgLulYmaWbDDS45eAAdBYyDuB_5q0": "jWfNjNvUluA", // viewChild - Tomar referencias del template
            "1ws9q0YN-tJy355cZlOXK7QY_qD8be8PQ": "cG8Swh-Snxk", // Determinar fin de scroll
            "1YTN9BliaML4eh-thTA0JBCiQ3hPk2n11": "ZbpK0y5aIMA", // Cargar siguiente página de Gifs
            "19capExinTzvx9GDlo7VFy2TW0Nt6KI5Z": "HXrCMzo26q4", // Preservar posición del scroll
            "1qfdB_4Rl2TitzuvqxghMoH4naT9L7V32": "ELDxfUMvK2Y", // Depuración de aplicación
            "1_y1tGB6NI2zhrhh4iWQf6VbSEaXBJnZR": "KOb_4BsZ8FA", // Introducción
            "10XYP1-rBVEP9zXnXiHZ6pMQRg8b_PYf6": "n-ZjP96RWD0", // Demostración
            "1nmLHhkpejM2TD4fxNDZvcY30aVGb0tyQ": "zN__fAaZ6kg", // Inicio de proyecto - CountryApp
            "1VHACC3ThVyvPid_Me0x_ECXsIxqqlneu": "3B7ohLaVUj8", // Rutas y estructura de carpetas
            "1EIVtJq7SuwFRXtIU9vVJ_xmEZzngSnOd": "CTLAwPnFyQ4", // Layout Components
            "1CyUJcela4rm-M-QacnqJfJkag5-B7Nxf": "aNmU_eqU9Kg", // DaisyUI - Componentes
            "1CnwI4wMSb--XhLOu7dZBWa8WxWhQZEvy": "-admTdzR4e8", // Menú superior e íconos
            "1yAlfXUJL_7ZJ1QVVpmJ8cA2WCkkKWotf": "PNY97HIymS0", // Inputs y Tablas
            "1JxCUaQdOcL2H2AyjXN_hvX9Q1YOKVEsS": "PCb_23mWfkQ", // Solución a la tarea
            "1htOZznIJqawYVkZ9DNMTqadzI-ZvFPHe": "7vVU4TDkBJI", // Guía de estilos - Resumen
            "1mJPsOZIZht4jBEPIzbDXXuw-FJROvenQ": "aiaKyhiY9TQ", // Introducción
            "1Ml13Qd9WqOzkor6rgRgdmyvZohmBa2-v": "VGYzxs9lDeY", // Demostración
            "1vKkwJYR_4dLB6r3-rn5C8SsMehZsOI9R": "RUFO8S2rDO8", // Continuación de aplicación
            "15dZOdcWsE-FLQ_evvew312ipr51hWTee": "-99DozYWn6w", // CountryService - Interfaces
            "11zFRV0z9N1xYNR9zcjc05ZZHI5b3afkj": "6TCLaut9BB8", // Country Interface y Mapeo de datos
            "1e4TVe7ykgkEYr26vat1H4nfQcGlN7jzs": "kqYuyACFVkE", // Solución de la tarea - CountryMapper
            "1s21jrEeve_HbT7P4ZNiF1BwKT5rjs6Se": "qVfLPs0oriA", // Nombre del país en español
            "1niz54XdrgyY5jBtPtM4AdHOhIST0GXA1": "HedsYp2vDb8", // Decimal Pipe
            "1bmIAkIsj6lo4eDBDsfXPOmEMOeu4mQ1z": "pGDen_C4BZ4", // Manejo de excepciones
            "1hCzgbDvluy6fuTxe_ZPyT2XYNATNR4As": "ZxRiPXfS7tA", // Reactividad con Resources
            "1cMLtjN9CSqK4xxF7X0b1cJzF1czhfFzu": "ADMZEsLe0eM", // Tarea - Buscar países
            "1uRtHNe3vMQeMLXMbFJWJp9KA_OY799MN": "VEthgTSCJrg", // RxResource
            "1gKkxgfGKbXq-oB7LPqsGC5sWk6c7L74d": "RU79P2Y0bew", // Mostrar diferentes estados al usuario
            "1wXhCltGmKvutPw2JX2uR9u9hAaWkQG-S": "M6QBwPmwo6E", // Información de un país
            "14TCiDfmg8Zq0KuQpZiOWmNeKaz251YXz": "81DalcCa_bY", // Detalles del país
            "1ssoVeQ0DJ530iE8dk9UfprnJEPoQY3_s": "H7LFNpbrLMw", // Resolución de la tarea
            "14pWTa6HKB76v3OAwk2va9RcOU6p2eHb6": "RuuoyiY8l9k", // Introducción
            "1calgVUwHMcX3dvHa4A5ao1HnzAjK7QEb": "2K6Izfkv-Fc", // Demostración
            "1-lq_pDCSvLgZ4Z8rlFlI8k5MQqVnUM7C": "96qL9rfYDKw", // Continuación
            "1shL7qDKFUO9vpF26bBMq6fEAyoy2Xh53": "8rAKS2QY32A", // Debounce - Búsquedas automáticas
            "1eyMOcXu2agGmJeCkVPG0eNt0cqB1kByD": "lN_sddYTBkM", // Caché de resultados
            "11gQUbxS0K9uJH8yX6-_wM13nJ1jbspFj": "WAdzgseSIH4", // Tarea - Caché de países
            "1auECtQv6nIjiobwQaWmBe-Ni4Zk8R0LG": "_7Mwo3t0iMA", // Tarea - Países por region
            "1V5q-u4kqq3Yk_0AlOf3SDsmlcUuefIH7": "EOGoqROaZ14", // Resolución de la tarea
            "1K1IaYd6mnko-RLlTUbCsDqVcC9bImjnS": "KefdTtsoKjY", // Preservar resultados - ActivatedRoute
            "1pOqSckyOiJO7C_XD5NY_qMiphpVU5wWa": "omIXt3S1ERU", // Cambiar queryParams vía código
            "1QllhxdbsRIqp92uCE-ldvLBEHf1cIvMW": "yqlbLTOkc2c", // Validar parámetros de query
            "1zIiIQomORHEW6TdqfWjtIitaXgJ7oKPj": "0IxXZPJA3mU", // Introducción
            "1aLbtZqipP_I5ioXIMqLd25zPh6qsF9cZ": "jlVdY2BaEAo", // Demostración
            "1yO7HPxR6qr5MSQHCOVfXmnbuCHlVtFVw": "QrBoKDTWr28", // Inicio de proyecto
            "18eLK6vwEGZ-VDChSHrMxNjiNnVc3VumF": "pPMW2HnPWE0", // Lectura de rutas dinámicamente
            "1xkVhvEaUxTpHbxCAr26FtVLdFqUjFNyb": "DFhD1eDwDvU", // UpperCase, LowerCase y TitleCase Pipes
            "1eV8Kie8cs0ltWiROFc7w-5-_JyeHJ7M0": "pAkG9KLrAxI", // Decimal, Percent y Currency Pipes
            "1TJED4HNr02KpJ09V28pfGb3zu3YvijRz": "tIT3w0B1dks", // Date Pipe
            "11r0b5l6mZPNwWR4yYI0Bv6G5P9KoeJFH": "yH8GSy6Lqw0", // Cambiar de idiomas
            "1oK4W4lkYEpv-tLN-aDZuFA0Qy32FGBXS": "2x8GB2-2nuY", // Cambiar locale dinámicamente
            "1B3CMHVIPNcpIky4rFIgHz6z9ZutTSwIQ": "agVsT48SgYk", // Content Projection
            "1Wvpa4P1hO1kgs6WCZqGKfVvfbqcp5Gcv": "ryTfNgu9PT4", // I18nSelectPipe
            "1HXNycE7bqQAyB9QnVcOeqjzj-UmoRiCY": "gljM2L7GIFM", // I18nPluralPipe
            "1v06SqMzLFB4VO3WRdVjGnYpjWPpnqvAB": "Et3TdKCEvTg", // SlicePipe
            "12X3okUfotbpxELdEdniwjG3eHCtOIQTb": "bTLfqPZT9HE", // JsonPipe
            "1B9z3umvLLTfQEA1DnkMxtlIX2wCFvqD6": "JL7waY7_xDo", // KeyValuePipe
            "1LkvFYm48ObtaxFO18CvLuaJkKjDG2kvW": "38Tif0tbH0M", // AsyncPipe
            "18t8SZvchYZlBqiihlZDFEaFBMpI5tZ_b": "BOouK6J8pqg", // AsyncPipe con Observables
            "1-QFCCZA-VfLwt7gRYYSctbIEpvC522JV": "uOnCx4k9oik", // Introducción
            "1wBHFmKqvKVEH4EbadF4Hic7E0kWkuGuZ": "BBh3wMVJaso", // Demostración
            "12lmXaqSTLiUd3vRfFlzJJJu_0QkOgCRu": "sd5qK6OuREc", // Continuación
            "1fsXogq2Qz_Zlsy_0nV8VzMVUNMOBs0mP": "APtSLRo6b-M", // Pipe personalizado - ToggleCase
            "1PaP2f9NxSUcOJr9j_qL_FLcJNgpd3vvO": "Tojwch4DQfI", // Preparación de proyecto
            "1F22H3mPP4ia96pm0GDCnjtNeI3FvyN0O": "-CGqMhcXfXc", // Pipe Personalizado - CanFlyPipe y HeroColor
            "1OmAtjZxfEitUibyOisc_Y_tm3BqU7Us1": "gttOVvbsct8", // Pipe personalizado - HeroTextColor
            "1-atNgqqYeK8K28hrwEuqvIsE8HAugFkG": "qHPpTiCa_vM", // Pipe personalizado - HeroSortBy
            "1Y2ZPDp8gRimzMJ_CSon07cdYA0MSK3w-": "dKm16Ga31yI", // Pipe personalizado - HeroFilterPipe
            "14iUQG88YEVHApo49bOGo6aWRo4Esdo4M": "PR67Eyw_pDY", // Introducción
            "1GQXeB6r71mPmByzdA3YgFRspQybBjRur": "rd7vMjRJ3uE", // Demostración
            "1CySKoHCn0NLRnw5JPeV_9hWig4DrEQCX": "cLQ6dDDGmdM", // Inicio de aplicación - FormulariosApp
            "1hfyuTWhWJs0lYvO-nGVfPedhUmLH6083": "QRV25VQno10", // Rutas padre y template HTML
            "1TxpVqF49YY3EiqWiBEUMcXOnKxweuXWc": "f8BNyadsB7Q", // ReactiveForms - FormGroup y FormControl
            "1eSNLdcXTVfg94EfqT6TlmeilLM6gbkpX": "sYVHJ0SPt6M", // Form Builder
            "1GfX9D2LWu_ysTucfgU8RKqwua1z4jn29": "oHC9CiZTnFk", // Validaciones de campos incluidos
            "1Sl8GXnAE8cEqfb2OJ5AMRUOiI-ap1zvl": "_Pdiucx_zG4", // Mostrar errores en pantalla
            "1YK0Fqwjk8K6I8Z2OWMYCH3ncAvwu6YRQ": "nixIU7vWEwo", // Mejorar re-utilización y experiencia de usuario
            "1oPomyXU4nenSPgyABXPxot7Zdht2hb5-": "7V9I9_qwx74", // Reutilización de lógica entre formularios
            "1-tNNOFuEY2nX6-8vIKZDHeIKcDxfXdOl": "0J6PgCRcoIo", // Formularios dinámicos con arreglos
            "11E5MC8vWCsm9GRRP-Ii3PgsJShwWFxa-": "qpKUf_9Ut9k", // Mostrar errores en pantalla
            "1xi_OCJ93XRHiSBhRRE7BK0BVvzB4W8hl": "qn5Ht5XRu68", // Agregar y eliminar controles de formularios
            "1c9A62nZVao8pGp68ytmmXZidHzFOzCfr": "wytUbvAdvYo", // Múltiples eventos desde el mismo campo
            "16BOe4KgEVLz6RUeB_nD7Sot_uIJQEAdB": "4PYwCI1LFqs", // Introducción
            "1nwgeFWM5WzEQpBsxbvWGutOLX4KtvBmE": "EzhvmezUskg", // Demostración
            "17Rml07SCRk5XmkualbBw4XV49KgPlstw": "-jBb7YgBDB0", // Continuación de aplicación
            "1PY4wyREPNXqR4es0BYUS6FTiLcRBXY5f": "3nR_c8BDhUU", // Switches, Checks y Radio buttons
            "1RV_BpmnFsJ4lri0aQ9tHRrxdU39NU3eC": "dVOsJDDBrVs", // Tarea - Formulario de registro básico
            "112zdC58WBV1lp3qp8ZwT_W61SjJfk4nE": "eemXhXHqUQM", // Validación contra expresiones regulares
            "1jBF2g-1AEvU4lUQjEhFgjQcInlWcEhmK": "Ndm1CbSh6lM", // Validación personalizada - Campos iguales
            "10o5Pe0yhT8RWHbkOoCvBhTJD8B0AMhzE": "qDLK335eVek", // Validaciones asíncronas
            "1_ewv6Ciy7LqwpWlCcAFwd-oH6r-lAHS7": "fZZ1UVkyB4I", // Validación personalizada - Síncrona
            "1EOosvoQMwt9D4QbLp4MNwk0qMwpiBUcY": "jtBPmwA47_0", // Preparación de ejercicio
            "13VR3GHJ6axfSDnR6G_jOu-LRpgmyFj8T": "4PYwCI1LFqs", // Primer selector controlado - Continentes
            "16X_Y1xAs_foha9LWWLFKWorQPAA5i04O": "hL78keQCUUI", // Suscribirse a los cambios del formulario
            "1WGd68Yg5sb3JbCmEy-zkxa82_uTrLeAK": "uyjeOk75cfg", // Llenar tercer selector
            "1dLKP57xVXLTyIaZ9KrZH-aOzOubCO4o0": "TXZq4dd5G1s", // Terminar el tercer selector
            "1KCBSn09I3-amhe16hNv7EkIrUkWljCpf": "4PYwCI1LFqs", // Introducción
            "1y5D2NrjozpDLPHFTV_SzOq1ics5uzPBU": "jmX_Jf6BJQc", // Demostración
            "1a452V6IE8vprfgrrWVANAWar24svr_G1": "BWjr1gD-vCA", // Inicio de proyecto - LifeCycle
            "1zhVkwlFzcH1lyX1mmqEdQq5KXzopVTo8": "Q2pSDeMr5zQ", // Ciclo de vida de los componentes
            "1rtE0nk5pEcnc6rcmQKn3xtxyDQGbS71b": "CFiVmoeCWgY", // Ciclo de vida - Segunda Parte
            "14WsOjoe7QA14RWF8E07AIkCRa50uEigG": "EWtma0v-WzQ", // Zoneless Angular
            "1nL6ZlkEex-jJuQKyJwuCXmhPtWOHYc0I": "hxc95Q-7OiM", // OnChanges
            "1SiU7uMJo-h-wlq8XSkU8wO0K2UsWCvka": "4PYwCI1LFqs", // Introducción
            "1rgG2PJDFhIfvoPNLy9N_6tNDCI0rj4k3": "wSXFaCqw9Eg", // Demostración
            "15YC3K4FTEXvl2Oj3qEehBByLe87qutZK": "aqxuFJWEHWM", // Inicio de aplicación - MapsApp
            "1txyxaVDgjrvVVKGx5RHA_Kof0i7CTLiN": "4PYwCI1LFqs", // Título en el Navbar - Observable - Señal
            "1HYth72J3n0vnptExE58ei50HsLF8_Gbm": "36tk2l0SCrE", // Variables de entorno .env - MapboxKey
            "1WDjYrM7eNDikan3RGwt9YldC8dr89yKB": "dRCyDw4IbC4", // Crear environments mediante un script
            "1L8geNg_E2t6aobBvZbLSb_wYidUKzk98": "zqnNNfsAjDU", // Mapa a pantalla completa
            "1GD-hE2uXvzPbKg-FatCqu04osfRQQ7cC": "CjJOU1tRKxk", // Controlar mapa - Zoom
            "1bq7gJe2X2xUQRQnI8C5Y_kDj1rHpZtPZ": "ogYl2BDTEKs", // Controlar mapa - Obtener Posición central
            "17NMMoMzn9tjMEUGW6wFSTmO9IhHGVpgV": "6w8DxKNe34E", // Controles propios de Mapbox
            "17jxnw1IO2Sy39EKa8GOe8NO49XnmzH9n": "bYOsVls49O4", // Marcadores en el mapa
            "1WAOj7R00s0hQ3WQiG3vcKH8jiHIfKsux": "iTVhXwYakY4", // Marcadores dinámicos
            "1yhZVxr1kZKAxchH9oOwi-PRPhAhEG_3F": "bIVBpGVq1r4", // Mostrar listado de Marcadores
            "1gcVSpSwLw_9nJl-Q8ZG6PmipBmgfPAUe": "wItRjoJi0Lw", // Eliminar marcadores
            "1sI0J5Cm24NBwpsfLoW7MCs1gLR0kNd47": "XGECiX3e91g", // Varios mapas en pantalla
            "1_3lJ_BMOCA5slcC__tzRJiWCsnJMyYw3": "4PYwCI1LFqs", // Solución de la tarea - MiniMap
            "1z5SIIGAFXKuUE_GJ21v4TDBV4uwsiHps": "24_vzTySZTQ", // Tailwind - Responsive design
            "1VwIZTKIetquIc-6rlERE_snqBtRc732Q": "PYGs4BmVsU0", // Construir y desplegar
            "1mMm_Kh-TQrQrVe-iV3hItPIRqWhn_dT1": "4PYwCI1LFqs", // Introducción
            "1TmQ9M5G5_rskt5etfbXfAe9PN32z7RKY": "VtlpHkIBB5s", // Demostración
            "1hdsysYrDf3s2Folbb2qAUV-onEu811KA": "4PYwCI1LFqs", // Inicio de proyecto - TesloShop
            "1X_hm561UrMg-_U9vZe3ZQTfwFgNWf1xR": "yOlaImDMaG8", // Páginas y rutas
            "1ch7mi94pkDkryUYWNFOuWjaQjz4heKPL": "Ts89nbcJB4M", // Fuentes personalizadas - Navbar
            "1CCexSReO6j_6gRC_BmHN8JOuHhy82tsY": "4PYwCI1LFqs", // Tarjetas de producto y FadeIn animation
            "1iobhDNILSSwVycIpJxfvhk30MyHPhlh4": "JQxZb3r85TU", // TypeScript - Path Alias
            "1r669dRNI_tdnv9s65Xn07PSrvDbNvd2H": "4PYwCI1LFqs", // Levantar backend - TesloShop
            "1jABZa7HQH9IEm3_6hv3l9csevcOXCAYY": "C2P7uO_pbfU", // Traer listado de productos
            "1r_BzTHRy6mYYN0FYhLCoC-xHDWvlih50": "SOhYNVVMLbk", // Variables de entorno y parametrización
            "1Bcn1_deduROp1eQSz9vBrsOAW01IgDQU": "2gcD8wIxWWI", // Mostrar productos en pantalla
            "1pHZYjodeLlB6Zh8ThHgX3hBYBjzM1Ovt": "me4ur8rtGXk", // Solución a la tarea - Mostrar Productos
            "1oNuP06iX0EpB5KTVuAv8SwmzwJqpu-Sy": "4PYwCI1LFqs", // ProductImage Pipe - Pipe Personalizado
            "1SHi6VFlbDtRVyAsNC2ruNDcYeE8teDKd": "GN-_5yMuv6M", // Pantalla de producto
            "18e7SVJ4qrMamIj7Zrs2t1EeoXqE_7mhe": "TUu4Sq8TY5w", // Carousel de imágenes
            "1sISJ6mk0Z0OGfu5hYP9hiowRbmBoBDWy": "RNr1QZM4A38", // Página de productos por género
            "1zqGwcBdCJ2xUcdyM3kse1JmAQB02QvCg": "4PYwCI1LFqs", // Introducción
            "1O5rvUch8G-Z7mNMadGDcbBCmD_4WWI3L": "ME7EY0nG_hs", // Demostración
            "12dJl99aPdiZgYIjVoreC8f7irPAmbrvO": "0zs21dWTTQY", // Continuación
            "18AW7Nz2084oCjIGlajB3SryquRDk9KsQ": "8_q_0UGaxRs", // Paginación local
            "1G-QEFzu_3bJALC4ZXf4l7Ov6MdtiSGrC": "x1GvW9MjDv8", // Paginación local - Funcionalidad
            "1pvnb0GIvurXASvTncRaqUdeJTML8d-2l": "1i_uRVB7kac", // Paginación con RxResource
            "1_P1-LCbDQNkQBEYhGDSddBKnjgQPYcR1": "yjMmMVN5B_k", // Servicio de paginación
            "1YEXUzX_DumPzmr2QXQQSUcSTVeiYKC5n": "Pyaq9B6iid8", // Caché de productos
            "1pHUGIB49Rlx5as1Lg6QLT87qieX8lr3n": "UvNZ38xKLGI", // Caché de producto
            "1CTaX2xC0fGPfkXqnT5kXFV_aZmaSAFCN": "4PYwCI1LFqs", // Introducción
            "1iV_391ELXmSm1atqoTx1q6AES4EqWNeU": "9X2w2t9lz2Q", // Demostración
            "19qIj54619YiI8ZBNs6t2TRuyMp0bN858": "GYxnfeLHKQI", // Continuación
            "1qezV0taAzO4-7fsv-JoBqeD8CemzUgpk": "SsqEPKucrIc", // Rutas y páginas de autenticación
            "1CuIofjMLMyQXkdaaDTrUGUFh74g2WiEg": "112ahoYhEno", // Formulario reactivo de autenticación
            "1APOSXsHUn7sQLlQd1bpwf4O4VA8-_99i": "NVPG_0kTXKE", // AuthService - Controlar autenticación
            "12L6ijTEYS9iQ9c3NfbIMRQNa4VA6EdMU": "4kENXHLI8c8", // AuthService - Parte 2
            "1BvQGwwkzYGYBDOz4GPBPw_aIxhD6B1Jc": "rOBFk_dE9zE", // Manejo de excepciones
            "14BnLV-H3KQE25ePoz4qWs9GrhwYJDPwT": "j9Nc8pV0k1k", // Revisar autenticación previa
            "1lcBWdEllvJi052MX_NIxnUmZUUNNbPpe": "ebVNm8IylrA", // Refactorización y principio DRY
            "1hVe3hmTDaqxeFIMoaVw0HFAfBarbVIre": "tN3yH07vgJo", // Mostrar usuario autenticado y cerrar sesión
            "1JcUPb4zTvzVLdBPfCUXvTQFgQXeoRlLz": "VDfvkWrjzXE", // Interceptores en Angular
            "1HL3iYhllE7CCo_eQoSWje0c0Yf5WlAgB": "cm7KzeKMLHA", // Auth Interceptor
            "1jUM6TPWD0v7IT8gc9zdsImcYERtcnIlr": "4PYwCI1LFqs", // Guards - notAuthenticatedGuard
            "1UsSogoy9jp-ugXGH6blGu1ur3ZvlqVvN": "MP39GG45mcc", // Tarea - Pantalla de Registro
            "1x0BF4SjYZ4XtioIv7iXWfrercvBvz-Gy": "4PYwCI1LFqs", // Introducción
            "1IoIEDEheVXdEWnG7BqVkH5I33O1SqjmY": "URJ3u_lnkmI", // Demostración
            "1rSuvsqwvvaTHKcT2woAJDtrzMjLGmlKT": "qiuPj0_dYUo", // Continuación
            "12_i0RBix0Ov2GRHxGRKE5qxeGloaTy6b": "IAooT28h5cE", // Diseño del panel administrativo
            "17w9M_tMBaEGHly4hzGX28u7BJuu8dU06": "4PYwCI1LFqs", // Autorización - IsAdminGuard
            "1up8DsthUSq_5EYDkTFt7pEsg5aoBoepX": "VMDA-3RMGlc", // Listado de productos
            "1VmQjzPWKK4DblC4K4vBl_IxNiZUNoTK8": "rd_EpY5dUt8", // Mostrar productos paginados
            "1hDQN3BCXqHZs18v_dhl3eFSxeoZj0NhG": "hlJG0lp2st4", // Página de producto por ID
            "1ssvhzn99CafO9wkJYM1GQEkPcvbQT3dG": "v05kPEh7sfw", // Estructura del formulario de producto
            "1OY4dZvO0oQnG6yO5TNXbOdyIX7tR63wO": "-7SPj3yWK9M", // Formulario de producto
            "1hfyi3HLuckksOpkacadYBHh3d1CD1k1q": "6rx6tGrtv9w", // Botones de selección
            "1ASQ761Gu8eBk7FPQvvZUlF1t-4dB0Pqr": "6opef2o54Aw", // Mostrar errores del formulario
            "1bzjkWYC5k4t1Q-ZXG1wSsGtrfGOLZxyN": "p710y7R_5-Q", // Preparar la data para actualizar
            "1RO2jzRDwPYJClagaY0YQtr3zmSf3Y0_0": "QstL1SRuH2U", // Actualizar producto
            "1BzEXTac_5PrqrgNGt7BNuvHzDGujyWNY": "XPwfy44oq5g", // Actualizar caché
            "1-7VhRINUJfqQrU8xgBhFyYkczls7HsGj": "kR4fw-hQ0pc", // Crear producto
            "1yD_vUe2PB1M5Q7f9bzXJ4JuJFFVbUEpU": "TB5tvy5Wb3Y", // Mejorar experiencia de usuario
            "1hRwc7dOVANIC23Dgpf6c0FipBPuh3heh": "4PYwCI1LFqs", // Introducción
            "1fl68A9sJjI8oBd7ACTpHhcxxDNX7tNjS": "Aoa5c3T4NdA", // Demostración
            "1vihwbfs-vWPNpvYUhLAj4zFxd34ELATg": "ZE-dxgf7Fb4", // Continuación
            "1qoWMSN14Z5b6iZF4PGIkFsp_VGoRwwvL": "Zwm2sizFKrs", // Seleccionar imágenes y mostrarlas
            "1Ym9487wifU6iLRmIlSrVSI2zmsqDMJlj": "TpAyvgBKiP4", // Solución de la tarea - Imágenes temporales
            "1yFHGzHzN_VBitXZpDChj-u4JN_yCngbK": "oAFcVeqH9rU", // Swiper - Dot fix
            "1W8hQG7szfBbKLKALsg49uVVEXoTD27vE": "mCwIWWpTvY4", // Subir imágenes - Servicio
            "1w6d9CTK9Tg_Z4Wpx0tpefS1YRVUaJrMO": "tO7hOlGwQjw", // Actualizar imágenes del producto
            "1lCcBruGy9VMZ9Tyvzdwy8OJ-B8YJNULK": "orxhsnYZERA", // Plan de despliegue
            "1DofjHdT_SZTmlWqCrzDrks4OwnsxKfpE": "9xtxmQLy7Yc", // Aprovisionar Base de datos
            "1liIGxDP8jCumCqpFunBLH44FIgP-8sXB": "b2WXvmlJ6l0", // Desplegar Backend - GitHub - Render
            "1ins85pIAMgg_mIZoxYs2OonO_oWeaNRE": "Jea0oQ53s18", // Preparar aplicación de Angular
            "1HnoEEFl73nWiW9flLpKCkbn5YgESIGd7": "75T26TYx9o8", // Desplegar aplicación de Angular
            "1BiGbnbh1uItAWiRPys5F52xwpdd60Ihj": "W-lp_nz_Xw8", // Demostración de la sección
            "1syHp_i4HvMioQl2NB2BfeaT7NOR8S29l": "zHGUC6tguPA", // Control Flow - @If
            "1JJHq5mGheXOOtJLobM17HbBnw8WrqbT8": "-eeMJGUT0Cg", // Defer Triggers - Interacciones
            "1iAXu-2xhePxXuBBv05aBuIOJ6PM362-m": "EJGyHmOkleo", // Despedida
        },
        // Git y GitHub
        "github": {
            "1q34jk8UkY49hBi27siT6PruFu0evr212": "jGehuhFhtnE", // Porque Necesito un Control de Versiones
            "1O0JBCa3fZorilVd6ZxpNWgsPSa8y2VZN": "POLNLfags2s", // Sistema Control Versiones Centralizada vs Distribuida
            "1BmhsWxzYoCnl8V1USdHnAtRdhH61CYjw": "44ziZ12rJwU", // Acerca del Curso y Valoración
            "1RP0mA4XLWpnDPG1Ob3TjT-Ibk892_IGi": "H2h_ew9dc_0", // Instalación Configuración Herramientas Curso
            "1V5MKvkXj442c1LlLOU3ok2SU4QKJaEJM": "JaKUEnVkAmY", // Crear una Cuenta en GitHub
            "1lzzYkAbK4W4XwGWvFpiFl45BavBCrUfy": "vlCXdvcgiE0", // Configuración Inicial de Git
            "1ZW1l0dZi0ENz4sEY9R1WgaEmHLiWZHKq": "y7KnQnyNpGQ", // Comandos Básicos Git y Ciclo de Vida
            "1ZhlWDczzbEPrOMJc-MjNvg66kI8ZAIyv": "mhDFswVTFW8", // Práctica de Comandos Git
            "179qzPysUT7BYWW-MAdYvByxejHPDqX19": "niPExbK8lSw", // Git Clone
            "1-TF_3st5MnasseRJ9ZVE1FHKhAawormJ": "VdGzPZ31ts8", // Git Stage
            "1RzqXhxXELsQsAmgZZH9t8c9UY6SOE7iP": "1Dc3sG5j8e4", // Git Commit y Más Opciones
            "1uRMkLtRyDqO9gt4gCGYy7AQMW3z7mMLZ": "FwP4uUXMukY", // Git Log y Más Opciones
            "1_C41YPwiWvtEWjWKLpjJJq2T1gIBgD13": "osO_eYMIKxM", // Git Push y GitHub
            "1ISUFFrQfZOgQ8REJ66pVefvOBSp4ds_T": "YX1W5OPcNGo", // Trabajo con Otros Usuarios y Commits
            "1a2CgfV_dHuCEUjpwF9DA68aAr3kK2gIa": "9aNANviDFwQ", // Git Pull y GitHub
            "1lNgwK7041Bdkbv7DhUndOcJ4uxpQTUYW": "Apx1oe6SUug", // Git Fetch
            "1WIQJy2zMYYF_msGRrc5RkW4K7wiJ2PX0": "HKPfy0ToKcw", // Flujo de Trabajo Git
            "1O8Xec1wgKhIJ6L_wKozI2ZQIahoAcE3_": "YcicuBgD8Ow", // Sincronización Git
            "1tLGT5KHa6J5D6mtqwbWHTiTmZpgmCKSc": "NCypziLViFY", // Introducción
            "1ht6nGHO-KgeVurmi_a5vVNHb14Mzh4f_": "F0o1epYfx24", // Crear una Rama
            "1RTHRGWWHugvumaTDL7tkng_kogyczJIw": "K0SthkuNg68", // Renombrar y Borrar Ramas
            "1Q1jSrSXtUwI6wPDiHnR1kqC1eX8G8i4y": "gC-X-o7Cj8g", // Fusionar Ramas (Merge)
            "1f7pJms5N8antzFGoyrJEeJmL3VwrDEKI": "Yqy24yJPor8", // Crear Rama y Git Checkout
            "1Y-yoprX2rsgZ92lqvj90CCbhS5CoixBG": "K2_k-9_mRlo", // Comando Switch
            "1FTyeNlouPqTIIRuifC-QomFfSt0GTcWW": "ufN38CUhfVU", // Conflictos al Fusionar Ramas
            "14Y12tdk-ypn_OW9tmOTD72b2xKWG9BML": "jDZD-DPpqD0", // Práctica Conflictos al Fusionar Ramas
            "1Aw3UjEcRF8MdX2cgrKH_cWyq69DG7fs3": "KKtXvgCquBI", // Qué es Fast Forward
            "16UnCKWk0HYZCdYa7fqIXvSKcjF-4ewgd": "9d7lq4oMyPk", // Configurar e Iniciar Nuevo Repositorio
            "1TAHkDM88iyEb3QtamaI-JyDOrOUgLfT4": "Ow3uc-oyhIo", // Git Checkout y Detached Head
            "13cIERlVnLw_gR5R7MycDROkDXYMNG0Nt": "mynT3_x29UU", // Git Restore
            "190gTBNvAznEX1P7kOZYrTz1Uw_3T6Oti": "6DGrGGLSf6U", // Git Reset
            "1-VGrgwcbuJU4iH4_CJkbQik3Z9-BAtWG": "TPnX7_nXkfw", // Git Revert
            "1VXW2l19poVLkL7NMOmeyP03Oqm9AJhrt": "Ikf7hjMDmzw", // Git Ignore
            "1RUveuBeQc5avE8plWvRkhm35ybfhrvdb": "Nd4XuygMSB8", // Configuración de GitHub y Git Push
            "1YdCgnAJbdue7nUVQ10vvQvsXeHq2446M": "zd5MOjxYNeI", // Git Tags
            "1JsANh39MrNJKVb_Lu_nXx0SjJxMutntj": "0QpBlMBDR68", // Git Fetch
            "13uymKYEFStVQdBo0Tbv3Kmofp5cs-okH": "_28_dZxpPQg", // Git Stash
            "1MXWL-GyKmty5SwKzuciPsGtdfgzb_OZj": "BPns9r76vSI", // Pull Request en GitHub
            "1JYktXM2WfZyBxfKIsi9y8nu2pdgWnirl": "CzOj076YGRY", // Resolver Conflictos en GitHub
            "1BnYnadYmvvY9uXSL37LQD7JpiRKqXvPs": "ErMT3ShkOL4", // Archivo README
            "1tonLhLcg4YzBzqg8nKgKHM0d8k79O1Cd": "TDVDya8eV2A", // Proyecto Forking
            "10UObx7O_UmakbEOMiEyH38uf34eJLTPM": "qW0lUGNGPwo", // Inicialización del Proyecto
            "1s199RKN3WXsXp4qH5ncenwy2jme1DogM": "TLLzSvcoVQg", // Configuración del Archivo .gitignore
            "1xH5HfIzGKfCjEA5wBeIc_7QyI-HundiQ": "xbNx7ZrqK6I", // Creación y Personalización del README.md
            "1sEtUaaPU1RdND-ALqWWh2-WfHbarTrfL": "eQMcIGVc8N0", // Creación del Repositorio y Sincronización en GitHub
            "1EWgbX-LtO1HgrHRYT9kEyVuRbpB5aZz8": "VeBFwIm7lSQ", // Creación de Rama y Archivo Formulario HTML
            "1-4VaGbUq0m-_Fr1-KU7i24pwijGIehGI": "ohuZXzMRAJk", // Creación Rama Feature Estilos CSS Fusionar Rama
            "1BmymwenBQCyfjlhcu14Q0PuG_YWAtuIy": "G_zKrG2mkrg", // Añadir Colaborador
            "1YPZ8LGcQ_8ncAeUCRHAJ-LRA15ksD0H3": "otSeGN-Vb24", // Trabajo del Colaborador Script JS y Fusionar Rama
            "1_JLdvmBTT1HUsEmyVQmTaIFBYy2S_b_N": "iYUTQRM049s", // Sincronización con GitHub
            "1L2ZTycsx3FzUkY4Xscxu9O6bbcstJQBC": "OQm8GNEg7iM", // Aceptar Pull Request y Fusionar Rama en GitHub
            "1A-If-Nixm45olEjspB_-M1AnSZuIV6If": "ANF1X42_ae4", // Introducción
            "1kExcT-aTkxFTc3kNBuvJp8wRztt-JyUU": "_A6qiReNjnI", // Crear un Repositorio Git
            "1UfEOljdh3CLl0hxeUHUJl7yWP6eOMeGC": "AYbgqmyg7dk", // Interfaz Git en Visual Studio
            "1AfhLa9LlYmRQF_2PEv8BzSkXEKFt7ZOq": "rAnn6vtLm90", // Clonar un Repositorio
            "1-DV27b4Przp3bQFsv2HInw4TuQxhzCdW": "a2sXSM8DKAo", // Commit y Push a GitHub
            "1rqbAxkz8XZZ_LkTgrJYUtdX_2M1HgwST": "OI9BJgjNBuo", // Fetch y Pull
            "1fNc1IG0HNVW9qY-h3xcGSarh0V45-wVI": "1Fjf7BylW60", // Stash
            "1oRE3w0H_JLP5P7Ce-b43VqCU9qZigO32": "VgSUKBJE16Q", // Crear y Trabajar con Ramas
            "1yb_KfkPZOPCS13WYFyBIOP3QHEDJRvB3": "tNniVv2necw", // Resolver Conflictos de Fusión (Merge)
            "13--JqscD8pQ8Rb83KE34OhqI6vrX0Tlo": "dF_agajZT0E", // Eliminar Rama
            "1nFiqNEEw1jAjzLcvad2-e5NPFWGrYOcQ": "juBQosR7CIU", // Pull Request
            "1YDivaCWEbUQE5694rsSWmLuyXCoSdrOW": "OQQ8thXkYi8", // Ver Historico de Commits
            "19qK69UycMpmWNTSCDMx5pRwUgEBq9jw6": "tjnRS0LkYpY", // Ver Historico
            "1KCGz7oRQakHfQt9M_uAH5E0eOMNqt42g": "YETooN5uV24", // Introducción
            "1lm1MYyvSIeOtsY-kAEMStkoeWFA9VS8K": "oP1q8hHVs5Y", // Creación de Proyecto y Git Init
            "1-R70UY2mH2MuLW1MzIGdwBV-fHNLCm5B": "wXgR6w-6UUU", // Control de Versiones Git y VS Code
            "1nqc1tYHN0Fx2cPpeIJNDEZrJ3IlrjtII": "gh9S8YSpvoc", // Git Ignore
            "1jb9er1FKslta-tFAH0GewTN7ti9BxLOZ": "QYIT6k4JOfM", // Ramas de Git
            "18QlxL__esG8J65IYIvrZaPfUIqdRnZ63": "EiIIl6u8nY4", // Resolver Conflictos de Fusión
            "1mT8yVYvvicFy8B5juQqCSdiSl99DecdU": "kiaW-al69EA", // Git Lens
            "1hkfHsoOfUgy-LWCQsgqaUingEqpuxfnR": "UAvJ905nsZ8", // README y Archivos Markdown
        },
        // Power Apps
        "powerapps": {
            "1E77KYi67vPyI2q0yNvC8aBHGOKDvS5nG": "mNi0q4ODWa0", // Objetivos del Curso
            "1JLpkLarivXtRoAvwPqnDlXX6STNEiJV3": "hM4qaN_GGJA", // Introduccion a la Power Platform
            "1R_ZUspVeZwt1vs2cnsYNFK6xAgbrtj0M": "M6rbgs9HReA", // Concepto NoCode
            "1O2BiDuVh5avr8iwdSl0tEmAJGnOwIj41": "JFFoCAWQi-0", // Ecosistema NoCode
            "19go1d3aiS6uJ4OjqdSDLKQgQCcoFnLs9": "0cWFFjN0f2k", // Inicializando Power Apps
            "1HAiYZ_OaQXzchSQb5CA_lPmmUEsUAfuu": "Y03LIcdnBaI", // Crear apps con plantillas
            "1fsN06O0WeB8lhOuuCmEMQxGiLq-HC1Ff": "WuVGypMXu2U", // Dataverse para almacenar datos
            "1d7imFtrIKG0wonBpHm0Nx1pwLybdhwhR": "PwBDBk4xgJU", // Entornos
            "14P_pjS-E_CQ9e-HYOpBrpOIl5FMGPNMr": "NkB3z1EoXfU", // Integraciones con Power Automate
            "1wDvd76s4IcxcA06odqBbUccZaC9hjRwh": "JAm9RceZ-Ls", // Algoritmos de inteligencia artificial
            "1pwXqa8iTMXYHpGkzjDqqJVNn-_Eohmt6": "C13-V32oLQo", // Conexiones
            "1P1xlboBSycMeFUCuFmW5b7Q1srcN9TIz": "Zs4nA7ChTYM", // Otros Elementos
            "1o7g3pA4qrwCwK2qDABiBPZal1PrPLuGk": "5n8-zkbryYw", // Crear aplicacion conectada a BD
            "1xJ2ZZutzJl-g0PyDODCSPpQ73_TWW3Rf": "CwySImbmIfc", // Estructura y Navegacion
            "1qRWXWhjj8f1Zj4vrrocOgnzFBjyvcjPw": "AJMBqTSIick", // Elementos Disponibles
            "13FnepVXcgWERIXx0yF1oV_AwDAHDTU15": "n0tX78xZYds", // Configuracion de Estilo
            "1qnzt_yRQzLbrFKjZFljgJFCaF561GZqN": "YIc6pW9aZII", // Propiedades de una App
            "1FkIs3-mwTSXxsTPJJBgIVhUOpK9KA5Bk": "ucAYZDKf7GM", // Bases de Datos
            "1xnPtNyhCBmLYHoo3jlwEKXEWLIXs_eBa": "RwCFcbbRc94", // Variables y Colecciones
            "1Lf7f6el9ybF0o3v-APhczIQ-AkNb3cMX": "B6W73zhHl9Q", // Insertar elementos multimedia
            "1HJcFwTMqUE5PfomXFo17MoDGrGOFKFvu": "TrDlCiUCu2g", // Formulario de Edicion
            "1BF63SIEUyMhcA0K35cK4YOyhWMwucJSj": "TdcHN9IfQuU", // Galerias
            "1xIcXpHwtDm6l4448SmpFJU7c6MBQ-7tZ": "muV31SA-IAE", // Gestion de Versiones
            "1xg8D4aHPVtIZaPFbBUEhTkyxliCw_Hcv": "_EWzTCcH2RE", // Gestion de Permisos
            "1sNgIOzWf1stm7SLsLp4Z11VkF70lshEF": "G8WnAHjlUVQ", // Introduccion a las expresiones
            "1OrP2MpHcNT4nw7pTU5fbjEEM3ut3balv": "O-zZGZeacFI", // Navegacion
            "1oao8a-NfntNMkjjR-KflgdzrzY6r9HmJ": "Qk8TLYBaIq4", // Enlaces externos
            "1OTYRFdzP2c7_2GJy_xyXrKdyCcOP3Dp_": "fdDxtAwPNfI", // Informacion dinamica
            "1M8XcqIPBf7SQBvOa0FKbtD77xWb0Nev3": "bAhVEmU1aIs", // Tiempo y fechas - Parte 1
            "1JUdBH7Dp_ZjJB69emy7HgmmxHN7Aby5P": "PHMN5LulbTk", // Tiempo y fechas - Parte 2
            "1O5fjXCEfl6QqsSNY45JdBSqI2fduLxkQ": "aJps7SvCuyo", // Colores
            "1Kpt9ykUtdd_OHTaJaRulLEWqdrq6SvEz": "9NJwrWqkfd4", // Cadenas de texto - Parte 1
            "1XSfZl4C_0gp4WuHLYIHmIWKiDp41XnMF": "Nf22wV9zTYg", // Cadenas de texto - Parte 2
            "1envYtfFJq8H2XTmMsiPsq0o9kQJJ0EYr": "y_YQfLCZIeE", // Funciones numericas
            "1PqT3wP_D6AelYlUKRabO4AmslbqWiz4e": "QX8mZhjV5c4", // Guardar evidencias
            "11Pujjxc0rS9wNL0HHIWiBt01GPFQF65I": "woOh5q5wOl8", // Notificaciones
            "1-JLrRPptgQoKp9IWJqSefxkAUkWAS5Mj": "6G1ZZege1QY", // Condiciones
            "17L4ML61i-aFGe4wUWbpObYfylXoYr_o-": "52S2dAY6RZg", // Comprobacion de datos
            "1aGfrX9GsZ7PEqPY7LgnwFXzOmNE8tQxZ": "5M5I1AuoAVc", // Extraer contenido
            "1sX8-NjmB1dkzZBerdYgy3kTGlWLvkMup": "E-hh2qPbJ4U", // Mostrar caracteres especificos
            "1Z5DTeuy8iBZDJsqeF1-XUmLg_KjEZQIG": "NQAycuERk-I", // Colecciones en Power Apps
            "16g5ijvRBT5TguBgoiIoCf6GMv5z4VfYC": "ci97zOlthlw", // Contenido estatico en colecciones
            "1GhwOPezHpONIB6Cr0D2ch7Iz1-lmQogM": "UKumJ8YAFMI", // Contenido dinamico en colecciones
            "1nzyX3I4x5es6Vwuuc_Nc40MOHpHf-16G": "Yhc4xSmdRVk", // Colecciones en galerias
            "1WZhuMJNpKJx4B9y_tOSamU2PWVCdqz8H": "Yby7dlkAqmc", // Eliminar elementos
            "109Fz6ENmgKzMVy0mqqwgQ9dWfKlME_Jq": "ENaoG5Mfl2k", // Eliminar elementos dinamicamente
            "1nB6nPKATGmDmd5UrY5bSid4PFFfhlf1B": "67NhSLBbPWU", // Eliminar elementos y condiciones
            "1x3k-v6llMMAsL100_ExXkcJGM3M_P0M_": "8i2TtCUdhU8", // Limpiar datos
            "1zEFbQZacEVez_kczTHITtfI2Ym4zhqQ4": "uPhNC9P81GE", // Obtener elementos
            "1JKvvhFywMKra6rQj0WsWj4-u8YeUspvA": "mrkxgCH60BQ", // Variables de pantalla
            "1Gv1JBof8EnGxtHCtDQMQaNPJ0yUMmz8I": "UxPIUAinZ0A", // Variables globales
            "1fFiRSeMVP8YCL_wE_7hO91fjd_ykKVxm": "hBrs2FK-35w", // Columnas de colecciones
            "1in-gSL9dZNop6FFvi6qk1NNv589UKu_Z": "8QtArrwLTeM", // Filtrar datos - Parte 1
            "1jWQTmIlhrOiyLP-7cnfZr9ajxn6rDA9X": "VYTa_Aoupqw", // Filtrar datos - Parte 2
            "1FWRZuzzJEA37nvSgwYgxy8aOMW7EJp1U": "pxPEqf-Eh1Y", // Visualizar datos filtrados - Parte 1
            "1gX_Y4JhKTmRBy_stplCr_Fy0FHqUz_n7": "F4tt-wlJWWk", // Visualizar datos filtrados - Parte 2
            "1JKv4OGV7vCy88D_wvrMZ5JHJswU8B1VY": "t8STLRs9qiE", // Ordenar elementos
            "1-IjsjbgmzkUjhpCVT49F0w4Ax9Eg5_TL": "p9ZW5v6ZKNY", // Actualizar elementos y condiciones
            "1BSlAj-MXZxT0HeWel3V6wuQF0jYsiY84": "iLedc3emrDM", // Eliminar duplicados
            "1cyARoktYtXUvYq2mMPaGzL9yKenERyey": "wVe011Fqimk", // Actualizar datos
            "1Sr5phelm9H6TzO6jDTlA_bnBR2W0S0OX": "RCeg2mgd6lY", // Almacenar datos de formularios
            "1X5swmm7LZ16Jmp6dschUIeoesz1JzQS4": "TMmcpiUZYLE", // Estados de formularios
            "1pBQhqIyU0vuSlbPoAcqHgOxg_Sp5f0SZ": "ZWr2-rRhL4A", // Modificacion de estados
            "1uVSNUh0Hn1StWKJsfTkDJR9kyVyxRSrL": "Zs4nA7ChTYM", // Eliminar elementos permanentemente
            "1ouDQFKeu_TSmeHN86d23e0E613JYQQue": "99CYXV5HJ8E", // Diseno de Pop-up
            "1vf6wJ6rIDKwqKrOVTUH2k72hTRQivU0t": "ydeSMOFY7ng", // Confirmar eliminacion de elemento
            "1qsuWIKedcoKoIPyNhYbOZxSnlEJSPF47": "tXZ0KWbB9LY", // Caso Practico - Gestion de Solicitudes
            "1zU5l-U7g7jycTDc_Ed4Vuxl6xdslKtBo": "1Qh5DmXgneU", // Diseno de aplicacion
            "1V6gMtUpcAJOQb2KvXjBvTCoXSoJR3OWd": "Xq2XSnpy84w", // Estructura de base de datos
            "1CevOZ0LpzaLaFRW41E8YTNcb65UFWzy4": "NoBya7rmAeM", // Entrada de datos
            "1Whkttjp4BhuqD0I5FMd9tvAIsTVGSZs1": "uqZ9Fx2d0wo", // Logica de aplicacion
            "1GD4TbpZXPD-MYNOf4RLYvpji0od-914y": "n8uMfjqKrXw", // Integracion con Power Automate
            "16w6Sk0FyRP2jbyUSYSqEDayZKhmXQuly": "JFFoCAWQi-0", // Crear flujo de nube
            "1Sxk2BAF-7pz48JqlDjViJlcXLXSMCFMn": "6oFdLMeaEpw", // Sistema de aprobaciones
            "1D9kBXDKxUuL8l5j-X6tOCAsZPvuIm0UG": "Owi9gY9QSo0", // Evaluar condiciones
            "1A5VPSGs0f4J-30k8la0UkUj0RI7I5Ned": "bihOpGpdJMs", // App en funcionamiento
            "1h348p8T5XwvTtYewo5ByGNenkg1GsaV4": "oI21qPLGxwM", // Actualizar origenes de datos
            "1XDpuhuzGyA0TEN9dFAiiJ5r6vNPl-o6c": "PJcTpDGDza4", // Caso Practico - Aprobacion de Material
            "1qAOSzWTTcBgpIx8WV_cPW7TkqGSB5e_3": "jZ54GfA7i8Q", // Power Apps como Trigger
            "1qPEWxMdLYVgBegwSUh3tjUa49-EJ0Fuh": "X2dzvdlnNMg", // Ejecucion de flujo
            "1IsmQhO8kofljw63XQqVTF21FOCw8mG06": "_R9MZ0jwk0Y", // Probar solucion
            "1QgKDeZTS7fVOXWd0-MjvXQPpiR5we8nJ": "GD1nmRkI-54", // Proceso backend
            "1I5bGFKSVkTQoVGtFwtlNrVnjWPYjUkB7": "R_W8hUDtMgA", // Desplegar solucion
            "1J0gWTRXiLy4phPjiAYDiDfj3yQd9BLkb": "h2hhBnVC3d4", // Gestionar notificaciones
            "19zGMutpzjSIM9aeTy_6Xu2Y2EHs--Kd8": "C13-V32oLQo", // Caso Practico - Digitalizacion Firmas
            "103YUJBa-cNUjtMtJ5zJFDjAwbr7c7IQx": "uHI4lbvt3FA", // Estructura y navegacion de la app
            "1f1UfIyiCZrRRfHS6ZI8Hlv8PAors9u8R": "RqNNgT6z4nM", // Crear variable para almacenar contenido
            "1wDKDxN8voeSY5HKFhzfX_cQB8d-stiEM": "BpxAmE_5kCE", // Obtener contenido de imagenes
            "1pj74rs853BVvRpABESHpSq5ao8pHtZ96": "0c9DAqzvCEg", // Proceso Power Automate
            "1jFed2WUeDUVktWTgST-a82djl97c_BIr": "1_F9msqF-f8", // Recepcion de parametros
            "1WOBj0TuMsCeGjD-HhEo-qtoyY4JtMIyk": "GgJzeIlRkiU", // Documento base
            "12JBLDV_SYOwTsf5Dq4n7UmjcghnAbpx1": "pOxeddRTEYs", // Firma de Contrato
            "1j1xUeVABOn1I87zFAxdxnWhgCPKpCGw5": "VLMptmlBaAg", // Integracion de app y proceso automatico
            "1sKrhBsMOZh5As_-Sj8TS21MKaTuyCmrY": "pwJuFbyhZFE", // Enunciado Ejercicio
            "1shjMDmaWHvBI-A3fuy8Ht5W6aDeK_1im": "FO_MvO1eB2A", // Estructura aplicacion
            "18GkyIt3AGX3RBjULr4-gtQno5BrcPh9H": "hMqwzGiA_G0", // Logica de navegacion
            "1xNZThXDNTYZ8SmO02xklYEUPErKeWVD8": "pQuRFnMta1Q", // Bases de datos asociadas
            "1Y2QbMY2aLHaIBwoIqJLWswjeWDi7YWNt": "SgzjrWQXP8E", // Enviar datos a la BD
            "1Dd_BkyHxg1Kyall9PUdDOVqrsue6hEXO": "SqcPOAnlqao", // Crear proceso backend
            "1Aabti-PplMV8lqt07zmaXs7ikb8ZqYy-": "I0Qx4oDZ6oQ", // Test backend
            "1A8yXT75fBILqFJrS7mWX1IpVmhxcqNI7": "Zs4nA7ChTYM", // Visualizar elementos BD
            "1QQFTp-dmK9uLfd2fhbyCd6XRzpKrBLGz": "lG46zdgn6pU", // Buscador datos BD
            "1SE7d2rV10r0ziAm10KbjoqIKCbGe_ARt": "D7pH7zrOcMQ", // Estilos en elementos de la BD
            "1d6HbvFMgwEPdiYvuWQ8i38Jd32y1FleG": "Jd-xsxEZ2H8", // Mostrar datos estaticos
            "1TQ4gMLH7Zd60PQWeqSqUEVQ508p_z_Ka": "TtihVa3rUp0", // Previsualizacion de documentos
            "1Peua9YYkWfpB56VrKQ8ApCmRhDw7pRl4": "cXs1bGM3C5k", // Testing de la aplicacion
        },
        // Power Automate
        "powerautomate": {
            "1NG0HrRRAW1yCijjmwKaHClVv_T1MFEsD": "WwTk_pF-IZc", // Presentación
            "1IHpKrpFkFXFhAo4VaTDkrLFjuBnhr4MO": "_YyH3z7lcsQ", // Introducción al curso
            "1v8p_jdXV-yOlNLTw1JWmHvLSzhGEBn-o": "JRNpx0WsYWg", // Que vamos a ver en el curso
            "17Q42bd33PZbwiwUZsd9b5uF0maucyjYY": "yTrKVpcYHuk", // A quien va dirigido este curso
            "1IXqpFxkUSxVL0G9Op9TsvHU7FlbvAp5w": "JMJTZUpSXvE", // Que es Power Platform y Power Automate
            "1YPdzf8HVeBNqs6CSiw3ph7QObTN1_8bN": "uaNyUsGTW9Q", // Que son los Citizen developers y los Pro developers
            "1wXIWJNKpPRxWaT78KNWJTa715ZgGiJo1": "5DrlCiTgzqM", // Licenciamiento de Power Automate
            "1vKxAb44owQd6yH3BTzgWKGUcbNsljdg_": "l7Rn4OIDYNk", // Precios y otras consideraciones del licenciamiento
            "1Tww-R8uOmLJcXdfM16PglHDKAZAe37qA": "kbYGFIo0WGc", // Cuentas de prueba (trial)
            "1o3u0Yc-5OCxWNN8Yyo_K7M7NY6ROw_Oa": "Gg4IaAetxxA", // Crear una cuenta tipo onmicrosoft y cuenta trial
            "1fpUcwDqIvNwIAPmg8B-_4wPlhfpOgbpR": "O8eP9HSABN0", // Cuentas de desarrollador
            "1K21slI0SxeCSpFxHwTeUSZLKgw0Ozwwh": "xjd_mcDmlGM", // Inciso sobre la creación de cuentas de desarrollador
            "1Gl0dNZcaxMTmetqdNQII-1cWq2dkfUXb": "_2zAx2cAfW0", // Crear una cuenta de desarrollador (con sorpresa incluida)
            "1s_438gQ7QAqo9vVearAmZwBeKxf-vJhe": "SryABu3iSIA", // Simulando la creación de una cuenta de desarrollador
            "1mawDwdEY2xMgISWQX2KkeC5TSKV-Jb-1": "YsFUtV3v49I", // Nota final sobre las cuentas de desarrollador
            "1H69ZBhR5XOlXacjtBo9AqY_xgSieJuwu": "VI_toQ-ilPA", // Primer vistazo al portal de creación de Power Automate
            "1DK9XIhdjVsn3X83cFL_mKnud_j1SB6j_": "2AMTMZ_wVJw", // Que son los entornos en Power Automate
            "1fu1sKtXqyCZWzB6ny46aBltDXJLx5uCd": "swd9GjeLt-4", // Gestión de los entornos
            "1I0UCHNCcaTdjnjLqiR1oczKbsjnwWcbT": "s0uDnQmlIbs", // Creación de un entorno
            "1mjRwgbsUJXO5MTImxILJzQtZxjKBcZY8": "d3T-C5i86E4", // Eliminación de un entorno
            "14jZPxxQiSEr5TPIdc27u6Uc0bwyEbVmD": "pMT058W0VKk", // Administración de entornos
            "1Suil87oJIwfqYxkkyuBBfCKKvn4P9bgA": "ZLI1sbf85P8", // Soluciones
            "1agRUatXQ5MU-EUofo7N0dhcSKrOcsWAD": "a7oJA66juFY", // Publicadores
            "1iKmLwkdvmMVDwT11ExQIe1Kf-wP2ZtG7": "Q7mQXPiGWp4", // Creación de un publicadores y soluciones
            "1iIIQssOLOqAxULrjJUF_YxRCJHhdHpMZ": "ldKXUJ-mCdg", // Flujos de trabajo
            "1IY7FbNWtvp4-9lKoXiYvEMhR-Whug-qJ": "TdJ_4iU2ju8", // Entendiendo las variables y los tipos de datos
            "1sHXXntzid1AHuJPUrq0U2SchEsBgUavX": "jn5EBwhMqsc", // Entendiendo los condicionales
            "1hOpYVEjab5sDUu30ZT4SqQ1O4J6TE8KF": "QUTjQOPj3oo", // Entendiendo los bucles
            "1BL2bGki2JNxEnAPr-7dDVUHGrT32WWCV": "NDCr_rlRtNU", // Que son los flujos de nube y cuando usarlos
            "1XyfV2qfJn7DlrZX2xo1_zHhra7MXkvHC": "Zl1EOVwqemw", // Antes de crear nuestro primer flujo
            "1dUpozcACvCzLEmc1c4pPGMI-Txc_8fxn": "udZAQbsPtWw", // El portal de Power Automate y el nuevo diseñador de flujos
            "1A0heYktJ4_RYw-fegvQZKsmOBaH803o6": "DkUtji_2ncM", // Primer flujo (flujos instantáneos)
            "1rpZLAcV0XZdE4P2rm_9J9GUOABeakeXU": "Z_eWgm2gB_o", // Probar los flujos
            "1Du-l3v7_luqR44mszCxGHNNLGROGljUK": "YBZRjbRlGRc", // Consideraciones finales del primer flujo
            "1w3KKtqTJdBFPikjZzJLemXGs7QpbsdLF": "9CTDrdErWSk", // Flujos programados
            "1dBAVwS1uQAXRrfvyCrKpse4klMF-lEOK": "T2xYvG2Cgno", // Describir para diseñar flujo
            "1i-iI7EZ0YCDbhB_yanQ_B0SlBPNpXjw8": "QaL8eD8F_w0", // Flujos automáticos
            "1Su7uBHhoIYQwd318rXLJ_IuGy8IcIstv": "wfndUWHwvQk", // Flujos desde plantillas
            "1St-Ut-qKqTrwTGfxamFvXM2KLZ6Of82a": "DON4WP3ZkIU", // Datos dinámicos
            "1nlL0ettPLdPu1pQMKvx40GTQkyhq0pyF": "wqjCwBaTsw0", // Funciones de expresión
            "1WJCfx46lqCU55W_hCTO_NtL7M4PkS2a8": "YAtCPpVecds", // Variables
            "1E4CVdmdkoDjnSikZxaRx4HoDLIoDzrmy": "hq8K95bXjDM", // Control - Condiciones
            "1E9SKMyaN6vq_lQN6kHDcOi9anRrJkrfQ": "it6B5E16Iog", // Control - Bucles
            "1CVyK6t9llCAj_KesbEDG8dZj9xGJarcY": "ihxYlicfR8Q", // Control - Switch
            "1MnXcmvGwAffZrrO6sZJO0Ppjeyl4Ksq2": "NCrBK1u6i_E", // Control - Terminar flujo
            "1OioWmqekIGE10LRUqPcRsjn5TX3Qzg4e": "kh2m8wFukgY", // Control - Scopes
            "1rPpc-gMI61lNVWBB7LBq7SxYRqlzyUfl": "MQFruodUv0M", // Compose
            "1vlWr9vhQWAcR5-dvEU_SeXyjgLBhNSPM": "pnwd-9qQKds", // ¿Qué es JSON y por que es importante
            "1jshhn39xH6t0kyKUbM2MzhkilSavBY71": "rN5PpFSnmVE", // Trabajar con JSON en Power Automate
            "1iqhVIcn6Bi7tCDABX0cmJE39QLiBldIR": "1CmxFKKUIzo", // Gestión de conexiones
            "1mil-yzsRMbc97_fhRo9kEMxLj5Ffyvsv": "BYLml405cYA", // Gestión de errores
            "16sxjo98iKQ_P5rGxkpSGl8ZjfDwrNKhH": "9cSIht-YK2o", // Trabajar con Email - Recepción de correos
            "1JX2GPBrzKN3BWE0cQz0J0ANUJWXg4F8Q": "KrCWwAxt6Xo", // Trabajar con Email - Envío de correos
            "1nr4ofDs_yrBRaPqMvQf0ld4yLN2AdHSy": "ojeQKDcFeOA", // Trabajar con Sharepoint y Excel On-Line
            "1Oago3oNhaBCQJQwlbSqKAR6IeIyBydaw": "uQDdyOkcNV8", // Compartir flujos
            "1HICkjr-u4sPlUcvXLr-OTsjnLvQR78Oa": "cCz2y-RaD1Q", // Que son los flujos de aprobación y casos de uso
            "1sA8FZ0rCGhTsFZf39Aagwvl3MM8fkg9N": "0U_pXluHMXY", // Creando un flujo de aprobación por correo electrónico
            "1MeHBEyVRuA20FrvOAkOOgHktNOxQQmin": "-6Rq5xj9W0Q", // Controlar la respuesta de un flujo de aprobación
            "1vmq7F0jXLb7_1zlHGPH9IMXBC8fdkF7E": "t7AigStDxOs", // Aprobadores de fuera de la organización
            "1YKcxjAhkatBKv-XC98CN1RUJBNdhzcGT": "CXD-OPYuKK8", // Flujos de aprobación en Teams
            "1R2N5e-IWRPTvQwSHi1yQfBoUp5-dw6zv": "lbagt7ht54Q", // Presentación del módulo (novedad)
            "13p4QlqXEyH-Rr0my2Hr5VZTegkZsaQ-M": "0c9DAqzvCEg", // Reutilización con flujos secundarios (novedad)
            "18rh2wOLo9TOudPqGgZMFOaMZVlA3Cqor": "kEG2wxzXcTc", // Historial de de cambios en los flujos (novedad)
            "1V0_LtwXCF6Kj76duoAbgaZ3TcpbowhPu": "kWKqu_DMSB8", // Historial de ejecuciones de los flujos (novedad)
            "1vYkeHAJLAYlaK_Z2M-qiYT5JtbveDZPF": "jAWfbdlchps", // Que son las funciones en Power Automate
            "1xk19AlUd5xlsw3FPiDxf1gHNFvF6Rxj7": "EYnOWZPGY2I", // Funciones para manipular texto - Trim
            "1thYpKXYVVENS7tXwF99ACIhFpLCl93NY": "HfB2MqHylCM", // Funciones para manipular texto - Split
            "1J3LqIyaZfypNx1II67lswyBh0B7XK13O": "fcYScsBnzjg", // Funciones para manipular array - Join
            "1nXKVtihp0gghlw037YWdQ57Pwl5TwAWC": "ODobGcpgGlk", // Funciones para manipular array - First y Last
            "1RiOP2dsA3ZkVzTAKSA5p6MSMMXu1VMH9": "n3dz3I43r2Y", // Funciones para manipular array - Take
            "1cYxw99NMXYEJLEAp8Ih5jPO3IHzA15Ms": "zQyuLVQg2ZE", // Funciones para manipular array - Skip
            "19NFrax-v9gMvR4Zb3synSuOpS5_sUxAc": "e1134VJSc9c", // Funciones para manipular array - Length
            "1d-avKLr3sc9pwCmePehe5T5becNFz1Sy": "GWx0rQkhIzc", // Soluciones manejadas y no manejadas
            "1_Xs4uPoI_2p7pNdbyuQI3NyVnR8mPoz5": "aNxUHTgOwuo", // Exportar solución
            "1xp9rHyCYqTmZdUxhpXYkppg_nwLObcvj": "BdoVIXFLh4w", // Importar solución
            "1qWJcr09cXadp-BwVIG_Kt-jZX1_lRbD6": "1eLNxiaeWXQ", // Variables de entorno
            "1BD7tb4Yp4gcRCE8xHt9QsOV2O62Ys94J": "YFKG7DADNVA", // Automatizar despliegue con Azure DevOps
            "1lW8eEoC5qYVt5bjfpkUk5wdsLak6X7Ja": "snZdRzfuNIo", // ¿Por que Azure DevOps
            "1cl5t2CdDdCo2Av4H_NB3qrweUEdSJbGV": "Ivdj6Gf_K-M", // Crear nueva cuenta de Azure DevOps
            "1FwZ6OctHSJouIfSuxF_XBZl2-GgI_d4p": "VSAhen0QiSc", // Crear identidades (aplicaciones de usuario)
            "1TZJiG7BHjhQrIBEOtVhtODIEDJfaXPRt": "8yPBoD3ZN4k", // Gestionar y configurar las identidades en Power Platform
            "16GXIFVpInlKiOe7jNzHqjtDy5lZMYbx6": "EFDr89bTVw4", // Crear un nuevo proyecto en Azure DevOps
            "1dP_iAe6mmg8tRXCbx-FIKFG6xcGXt12W": "4q0DuXIL0d8", // Configurar la identidad en Azure DevOps (conexiones de servicio)
            "1_tQCD9gk1GGrSkGa_H7SEzbQm_ie3fXZ": "7VgLUzRXMGs", // Crear una pipeline para automatizar el despliegue I
            "18Gv81xt26Nedgm0-99oF78Q3wGki5z-b": "JQj3DZruwZc", // Crear una pipeline para automatizar el despliegue II - Artefactos
            "1Hkosl7fGRIVpveNFBlSz5cPmHsymi9zF": "MrvALGffY8c", // Crear una release para automatizar el despliegue
        },
    };

    const ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    const VALID_ID = /^[\w-]{11}$/;

    /** ID de YouTube de la lección, o null si no tiene video asignado. */
    function getId(course, lessonKey) {
        const id = VIDEOS[course] && VIDEOS[course][lessonKey];
        return typeof id === 'string' && VALID_ID.test(id) ? id : null;
    }

    /** URL para el iframe del reproductor. Sin video asignado devuelve about:blank. */
    function embedUrl(course, lessonKey) {
        const id = getId(course, lessonKey);
        return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : 'about:blank';
    }

    /** URL para abrir el video directamente en YouTube. */
    function watchUrl(course, lessonKey) {
        const id = getId(course, lessonKey);
        return id ? `https://www.youtube.com/watch?v=${id}` : null;
    }

    /**
     * Crea el iframe del reproductor. YouTube exige el encabezado Referer para reproducir
     * embebidos, por eso se fija la política aunque la página use no-referrer.
     */
    function createFrame(course, lessonKey, title) {
        const frame = document.createElement('iframe');
        frame.src = embedUrl(course, lessonKey);
        frame.title = title || 'Video del curso';
        frame.allow = ALLOW;
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        return frame;
    }

    window.YouTubeVideos = Object.freeze({ getId, embedUrl, watchUrl, createFrame, ALLOW });
})();
