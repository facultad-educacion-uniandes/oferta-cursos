/* Datos de la oferta de cursos — Facultad de Educación, Uniandes.
   Se edita desde admin.html. Si lo editas a mano, conserva el formato JSON.

   categoria = pregrado | posgrado; tipo = LIC | MS | ESP | DOC;
   track (solo MS) = profundizacion | investigacion | compartido;
   secciones[].profesores = ids de profesores. */

window.OFERTA = {
  "temas": [
    "Inteligencia artificial",
    "Educación inicial",
    "Aprendizaje y desarrollo",
    "Bienestar y socioemocional",
    "Ciudadanía y democracia",
    "Currículo y pedagogía",
    "Innovación educativa",
    "Investigación educativa",
    "Evaluación educativa",
    "Política y liderazgo",
    "Matemáticas y STEM",
    "Práctica docente",
    "Diversidad e interculturalidad"
  ],
  "cursos": [
    {
      "id": "c90",
      "titulo": "SEMILLERO EDU+IA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-1114",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-90.png",
      "descripcion": [
        "Ser un espacio de pensamiento crítico y acción transformadora frente a la integración de la inteligencia artificial generativa (IAGen) en la educación. Este semillero busca formar educadorxs que usan la IA como interlocutora pedagógica, comprendiendo la importancia de fomentar, ejercer y cultivar la agencia humana en el centro de las decisiones educativas.",
        "Promovemos la co-inteligencia, la alfabetización digital crítica y situada, y el diseño de futuros educativos deseables centrados en el ser humano."
      ],
      "temas": [
        "Inteligencia artificial",
        "Investigación educativa",
        "Innovación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84910",
          "horario": [],
          "profesores": [
            "p18"
          ]
        }
      ]
    },
    {
      "id": "c91",
      "titulo": "SEMILLERO IGUALDAD DE OPORTUNIDADES",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-1115",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "descripcion": [
        "El semillero tiene por objetivo formar a jóvenes investigadores en el análisis y comprensión de problemáticas de política social. Mediante el análisis de datos cuantitativos y cualitativos y revisiones de literatura, aprenderemos sobre desigualdad en educación, cierre de brechas de género en educación y la importancia de la evidencia empírica para formular políticas sociales en el contexto de América Latina, y particularmente de Colombia."
      ],
      "temas": [
        "Investigación educativa",
        "Política y liderazgo",
        "Diversidad e interculturalidad"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87696",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c89",
      "oculto": true,
      "titulo": "NEURODESARROLLO Y REGULACIÓN EMOCIONAL EN LA PRIMERA INFANCIA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2014",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-89.webp",
      "descripcion": [
        "Este curso aborda los principales aportes de las neurociencias del desarrollo para comprender cómo se construyen los procesos cognitivos, sociales y emocionales durante la primera infancia. A partir de una perspectiva interdisciplinaria, se estudiarán el desarrollo y la arquitectura cerebral, las relaciones tempranas, el estrés y la adversidad, así como los procesos y estrategias de regulación emocional y su influencia en el aprendizaje y el bienestar infantil. El curso busca que los futuros licenciados desarrollen una comprensión fundamentada del desarrollo infantil y fortalezcan sus capacidades para promover interacciones y ambientes educativos sensibles, seguros y emocionalmente favorecedores para niños y niñas.",
        "Este curso se concibe como un puente explícito entre la neurociencia del desarrollo y la práctica pedagógica: cada bloque conceptual se acompaña de un caso aplicado, de manera que los estudiantes no solo comprendan los procesos cerebrales y emocionales de la primera infancia, sino que aprendan a traducirlos en decisiones, interacciones y estrategias de aula fundamentadas en evidencia."
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "5:00 PM",
              "fin": "7:50PM"
            }
          ],
          "profesores": [
            "p20"
          ]
        }
      ]
    },
    {
      "id": "c87",
      "titulo": "CBU - EDUCACIÓN Y DEMOCRACIA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "CBUH-1158",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-87.webp",
      "descripcion": [
        "El curso aborda varias maneras de concebir la democracia y por diferentes relaciones que aparecen entre ella y la educación. Pero el interés principal aparece en el uso de estos elementos teóricos para la propia formación ética y ciudadana, para preguntarnos por las implicaciones que tienen para la propia vida. Así, en cada tema que trabajamos, abordamos alguna idea o principio central, o algún debate o preocupación propia de él, y nos preguntamos cómo nos toca, cómo somos a veces parte de los problemas, o qué nos demanda. La idea es examinar críticamente nuestras actitudes y emociones, entendiéndolas como claves en nuestro carácter y por lo tanto también para definir en últimas nuestras acciones en nuestra condición de ciudadanes y de miembros de una comunidad educativa. Este examen reconoce que hemos desarrollado —o dejado de desarrollar— dichas emociones y actitudes en contexto sociales y culturales particulares que también es necesario examinar. Así, este curso se alinea con la filosofía general que guía el CBU y en general a la educación integral uniandina al ayudarnos a desarrollar tanto unas comprensiones críticas particulares de 1) temas sustantivos de educación y democracia, y de 2) nuestra propia manera de ser en esos dos ámbitos de la educación y la ciudadanía; como a desarrollar competencias para continuar enriqueciendo esas comprensiones en el futuro. A les estudiantes este curso les servirá para reconocer y asumir más plenamente su vida en sus diferentes ámbitos, incluido el laboral, desde una comprensión más profunda de sus posibilidades y responsabilidades en la construcción colectiva de dichos ámbitos."
      ],
      "temas": [
        "Ciudadanía y democracia"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84803",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "2:00 PM",
              "fin": "3:20 PM"
            },
            {
              "dia": "JUEVES",
              "inicio": "2:00 PM",
              "fin": "3:20 PM"
            }
          ],
          "profesores": [
            "p17"
          ]
        }
      ]
    },
    {
      "id": "ccbuh1185",
      "titulo": "CBU - EDUCACIÓN Y SOSTENIBILIDAD",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "CBUH-1185",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-cbuh-1185.webp",
      "descripcion": [
        "Una de las preguntas más importantes a las que nos enfrentamos con la crisis de la sostenibilidad es ¿Qué podemos hacer al respecto? La mayoría de nosotros reconocemos que tenemos que cambiar nuestros comportamientos cotidianos y que, dada la profundidad y la escala de las crisis, necesitamos un cambio rápido y sustantivo.",
        "En este curso veremos cómo podemos generar cambios y transformaciones (a nivel individual, organizacional y social) para la sostenibilidad desde la educación formal y no-formal. El curso está diseñado para personas en diferentes carreras (artes, humanidades, ciencias, ciencias sociales, derecho, ciencia política, educación, etc.) interesados en promover sostenibilidad desde sus propias disciplinas y en diversos espacios institucionales."
      ],
      "temas": [
        "Ciudadanía y democracia",
        "Política y liderazgo"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "86992",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "3:20 PM"
            },
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "3:20 PM"
            }
          ],
          "profesores": [
            "p5"
          ]
        }
      ]
    },
    {
      "id": "c86",
      "oculto": true,
      "titulo": "CBU - PENSAR, SENTIR Y APRENDER EN TIEMPOS DE IA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "CBUT-1029",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-86.webp",
      "descripcion": [],
      "fijarPrerrequisitos": true,
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84635",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "15:30",
              "fin": "16:50"
            },
            {
              "dia": "MIÉRCOLES",
              "inicio": "15:30",
              "fin": "16:50"
            }
          ],
          "profesores": [
            "p18"
          ]
        }
      ]
    },
    {
      "id": "c85",
      "oculto": true,
      "titulo": "CBU - EXPERIMENTOS DE POLÍTICA SOCIAL: ¿QUÉ SABEMOS Y A DÓNDE VAMOS?",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "CBUT-1116",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-85.webp",
      "descripcion": [],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84722",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "9:30 AM",
              "fin": "10:50 AM"
            },
            {
              "dia": "JUEVES",
              "inicio": "9:30 AM",
              "fin": "10:50 AM"
            }
          ],
          "profesores": [
            "p16"
          ]
        }
      ]
    },
    {
      "id": "c84",
      "titulo": "TEORÍAS Y RETOS DEL APRENDIZAJE",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-1100",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-84.webp",
      "descripcion": [
        "El aprendizaje es uno de los procesos psicológicos más intrigantes. Por una parte, es central a la adaptación de los organismos al ambiente y por esta razón pasa desapercibido. Por otro lado, requiere condiciones muy precisas para su ocurrencia y es relativamente raro en ciertas ocasiones. Además, es el producto de complejos procesos biológicos, cognitivos y socioculturales. Pero, sobre todo, el aprendizaje es, en últimas, una condición necesaria para el logro de los objetivos educativos y para la recreación permanente de la cultura. Dicho de manera simple, sin aprendizaje no hay educación.",
        "¿Qué es el aprendizaje? ¿Cómo ocurre? ¿Cómo podemos promover el aprendizaje y saber que alguien ha aprendido? En este curso estudiaremos las principales teorías que han intentado responder estas preguntas: las teorías conductistas, las teorías cognitivas y la teoría sociocultural. Este recorrido nos llevará a comprender que no hay una única respuesta para esas preguntas y que, por el contrario, el aprendizaje ha sido definido y explicado de diferentes maneras. Este curso parte de la idea de que todas esas teorías tienen fortalezas que deben ser valoradas cuando se trata de entender los problemas que supone la educación. Adicionalmente, al estudiar esas teorías veremos que, aunque solo algunas de ellas hicieron planteamientos explícitos para la educación, todas tienen implicaciones importantes para la práctica pedagógica. A lo largo del curso prestaremos especial atención a esas implicaciones para que, al final del semestre, comprendan el lugar que esas teorías pueden tener en su práctica futura como educadores."
      ],
      "temas": [
        "Aprendizaje y desarrollo"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "74944",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "8:00 AM",
              "fin": "9:50 AM"
            },
            {
              "dia": "JUEVES",
              "inicio": "8:00 AM",
              "fin": "9:50 AM"
            }
          ],
          "profesores": [
            "p14"
          ]
        }
      ]
    },
    {
      "id": "c83",
      "oculto": true,
      "titulo": "DIVERSIDAD Y EDUCACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-1103",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-83.webp",
      "descripcion": [
        "Una educación de calidad valora la diversidad y genera equidad de oportunidades para que todos los integrantes de la comunidad educativa participen y aporten a los procesos de enseñanza-aprendizaje que les unen. Sin embargo, históricamente, la educación ha tendido a homogeneizar a los estudiantes y promover epistemologías hegemónicas, por lo tanto se han generado procesos de exclusión. Este contexto convoca a los educadores a pensarse ¿cómo transformar la educación para lograr procesos incluyentes, que reconozcan y acojan la diversidad humana? En este curso analizaremos las distintas formas en que marcadores de identidad interactúan con las prácticas culturales de exclusión en la educación y las posibilidades de una educación inclusiva."
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82465",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p14"
          ]
        }
      ]
    },
    {
      "id": "c82",
      "oculto": true,
      "titulo": "SEMILLERO DE INVESTIGACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2000",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-82.webp",
      "descripcion": [
        "Este curso busca brindar a los/as estudiantes la oportunidad de participar de primera mano en actividades investigativas del grupo de investigación en educación para la primera infancia. Esto implica aproximarse de manera crítica a diferentes herramientas, metodologías y temáticas, así como hacer parte activa de distintas fases del proceso investigativo."
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "83155",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c81",
      "titulo": "SEMILLERO MINDSET LAB",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2002",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-81.webp",
      "descripcion": [
        "Si desea inscribir el curso debe conversarlo con la profesora Paula García (pb.garcia@uniandes.edu.co)"
      ],
      "temas": [
        "Bienestar y socioemocional",
        "Aprendizaje y desarrollo",
        "Investigación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85856",
          "horario": [],
          "profesores": [
            "p14"
          ]
        }
      ]
    },
    {
      "id": "c80",
      "titulo": "SEMILLERO DE INVESTIGACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2004",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-80.webp",
      "descripcion": [
        "Este curso busca brindar a los/as estudiantes la oportunidad de participar de primera mano en actividades investigativas del grupo de investigación en educación para la primera infancia. Esto implica aproximarse de manera crítica a diferentes herramientas, metodologías y temáticas, así como hacer parte activa de distintas fases del proceso investigativo."
      ],
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85750",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c79",
      "oculto": true,
      "titulo": "INVESTIGACIÓN EN EDUCACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2007",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-79.webp",
      "descripcion": [],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82468",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "11:00 AM",
              "fin": "12:50 PM"
            }
          ],
          "profesores": [
            "p13"
          ]
        }
      ]
    },
    {
      "id": "c78",
      "oculto": true,
      "titulo": "INVESTIGACIÓN ACCIÓN EN EL AULA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2011",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-78.webp",
      "descripcion": [
        "El curso Investigación Acción busca que el estudiante: comprenda las fases y procesos inherentes al ciclo de la investigación acción y aplique estos conocimientos a la reflexión continua que permita la transformación, rediseño y permanente evaluación de su práctica como profesional de la educación; caracterice, reflexione, diseñe e intervenga su entorno educativo con el fin de transformarlo de manera crítica y participativa; y reflexione de manera sistemática sobre su práctica educativa mediante el uso de diferentes técnicas de recolección y análisis para resolver problemas transformándolos."
      ],
      "prerrequisitos": "INVESTIGACIÓN EN EDUCACIÓN Y PRÁCTICA FORMATIVA 1.",
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.",
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "83156",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p12"
          ]
        }
      ]
    },
    {
      "id": "c77",
      "oculto": true,
      "titulo": "CALIDAD DE LAS INTERACCIONES EN LA PRIMERA INFANCIA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2018",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-77.webp",
      "descripcion": [],
      "observaciones": "Solo para estudiantes que cursan Licenciatura en Educación Infantil como primer o segundo programa.",
      "obligatoriaEn": [
        "Licenciatura en Educación Infantil"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82469",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p11",
            "p6"
          ]
        }
      ]
    },
    {
      "id": "c76",
      "oculto": true,
      "titulo": "EVALUACIÓN DEL APRENDIZAJE",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2103",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-76.webp",
      "descripcion": [
        "En este curso se espera que los estudiantes se apropien de los principales conceptos y enfoques de la evaluación en el contexto del aprendizaje, adquieran habilidades para el diseño y validación de instrumentos, así como de la interpretación de resultados de evaluación. De igual forma, se espera que reconozcan los efectos que tiene la evaluación sobre las personas, así como los valores e intereses que subyacen al ejercicio de la evaluación. En concordancia con lo anterior, este curso está propuesto desde un enfoque de aprendizaje orientado por proyectos, en el que los estudiantes sitúan un contexto de intervención en el cual diseñan e implementan una propuesta de evaluación, lo cual les permite desarrollar las competencias propuestas."
      ],
      "prerrequisitos": "PRÁCTICA FORMATIVA 1.",
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.",
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82471",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p10"
          ]
        }
      ]
    },
    {
      "id": "c75",
      "oculto": true,
      "titulo": "CLIMA DE AULA Y COMPETENCIAS SOCIOEMOCIONALES",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2104",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-75.webp",
      "descripcion": [
        "El aula es un espacio dinámico en el que, además de las actividades específicas de enseñanza académica, ocurre una multiplicidad de interacciones igualmente formativas. Los profesores, como líderes de buena parte de las experiencias que suceden en el aula, tienen el reto de manejar (gestionar) el aula para garantizar que los estudiantes aprovechen al máximo las oportunidades de aprendizaje que sus maestros les ofrecen. Aproximaciones recientes amplían la visión tradicional del manejo de aula para considerarlo como las acciones que los docentes realizan para crear un ambiente que apoye y facilite tanto el aprendizaje académico como el social, emocional y moral. En otras palabras, el manejo de aula no sólo busca establecer y mantener un ambiente ordenado y eficiente para que los estudiantes se involucren en un aprendizaje académico significativo, sino que también busca promover el crecimiento social y moral de los estudiantes. En este curso abordaremos el manejo de aula desde esta perspectiva, desarrollando en sus participantes competencias docentes que les permitan construir un clima de aula propicio para la formación de ciudadanos democráticos: participativos, activos, críticos, autónomos y cuidadosos."
      ],
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.",
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82472",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p15"
          ]
        }
      ]
    },
    {
      "id": "c74",
      "titulo": "PRÁCTICA FORMATIVA 1",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2201",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-74.webp",
      "descripcion": [
        "La práctica es un escenario de formación académica y de preparación para el mundo laboral en el cual los estudiantes desarrollan interacciones que enriquecen su dimensión personal, profesional y ética, mientras adquieren y utilizan conocimientos y habilidades necesarias para el ejercicio de la disciplina que estudian. En el caso de las licenciaturas, la práctica pedagógica es el eje fundamental que orienta la formación del futuro maestro, le posibilita la construcción y socialización del saber pedagógico, y le permite la comprensión y apropiación de las dinámicas del aula y su contexto, reconociendo las diferentes dimensiones y modalidades de formación de niños, niñas, adolescentes, jóvenes y adultos. Es así, como las prácticas contribuyen a la formación de un maestro que, desde reflexión sistemática, crítica y ética de su acción pedagógica, emprende innovaciones que le ayudan a mejorar y garantizar los aprendizajes de sus estudiantes (MEN, 2014 y 2016), así como formar ciudadanos autónomos, pacíficos, incluyentes y participativos, orientados por un sentido de justicia y responsabilidad social. Entendemos la práctica como un espacio para aprender a enseñar y a investigar, la oportunidad de analizar modelos de enseñanza de otros colegas, conocer la cotidianidad de la escuela y un medio para afianzar el compromiso político y social con la educación.",
        "La práctica formativa I, en particular, está orientada al desarrollo de la capacidad de los estudiantes en ser observadores sistemáticos, rigurosos y responsables del ambiente social, emocional y de aprendizaje del aula, a través de un modelo de vanguardia. Esto les permite a los estudiantes matizar su observación, su juicio y su concepto con los lentes de un profesional crítico, orientado por la búsqueda de la excelencia de su profesión y de la construcción de una cultura de la ética del cuidado en el aula."
      ],
      "prerrequisitos": "Educación: Teorías y retos del aprendizaje",
      "fijarPrerrequisitos": true,
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.",
      "temas": [
        "Práctica docente",
        "Evaluación educativa"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "29382",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p16"
          ]
        },
        {
          "nrc": "87152",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c73",
      "titulo": "PRÁCTICA FORMATIVA 2",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2202",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-73.webp",
      "descripcion": [
        "La Práctica Formativa 2 es un espacio para aprender a enseñar mediante la observación, la indagación y la intervención pedagógica situada. Cada estudiante analizará cómo el Proyecto Educativo Institucional (PEI), su enfoque pedagógico y las dinámicas del colegio influyen en la planeación, la implementación y la evaluación de las clases. La práctica también permite reconocer la enseñanza como una labor ética, colaborativa y susceptible de mejoramiento continuo.",
        "Los aprendizajes previos y las experiencias adquiridas en la Práctica Formativa 1 también permitirán que los practicantes realicen comparaciones sobre las dinámicas de aula en contextos educativos distintos."
      ],
      "prerrequisitos": "Educación: Práctica formativa 1",
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.\nEs necesario haber cursado el 50% de los cursos disciplinares.",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "75099",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p12"
          ]
        },
        {
          "nrc": "87153",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c72",
      "titulo": "PRÁCTICA FORMATIVA 3",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2203",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-72.webp",
      "descripcion": [
        "La práctica es un escenario de formación académica y de preparación para el mundo laboral en el cual los estudiantes desarrollan interacciones que enriquecen su dimensión personal, mientras adquieren y utilizan conocimientos y habilidades necesarias para el ejercicio de la disciplina que estudian. En el caso de las licenciaturas, la práctica pedagógica es el eje fundamental que orienta la formación del futuro maestro, le posibilita la construcción del saber pedagógico y de compartir con sus saberes, dudas y dificultades; las prácticas se configuran como el espacio donde se logra la comprensión y apropiación de las dinámicas del aula y su contexto, el reconocimiento de las dimensiones y modalidades de formación de niños, niñas, adolescentes, jóvenes y adultos; las prácticas contribuyen a la formación de un maestro que desde la crítica y reflexión de su acción pedagógica emprende innovaciones que le ayudan mejorar y garantizar los aprendizajes de sus estudiantes (MEN, 2014 y 2016). Entendemos la práctica como un espacio para aprender a enseñar y a investigar, la oportunidad de analizar modelos de enseñanza de otros colegas, conocer la cotidianidad de la escuela y un medio para afianzar el compromiso político y social con la educación."
      ],
      "prerrequisitos": "Educación: Práctica formativa 2",
      "observaciones": "Solo para estudiantes que cursan cuarto semestre en adelante.",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "32300",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p18"
          ]
        },
        {
          "nrc": "87154",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c70",
      "titulo": "RETOS PEDAGÓGICOS DE LA DISCIPLINA 1",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3103",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-70.webp",
      "descripcion": [
        "Crear una planificación curricular en el área de formación que contribuya al logro de las expectativas y a la superación de las limitaciones de aprendizaje de los estudiantes, utilizando la metodología de análisis didáctico implementado en el curso. Al ejercitarse en la realización del análisis didáctico de un tema de su área de formación, los estudiantes de licenciatura pondrán en juego los organizadores del currículo y desarrollarán conocimientos, habilidades y actitudes para:",
        "Establecer expectativas de aprendizaje e identificar limitaciones de aprendizaje de sus estudiantes.",
        "Prever las actuaciones de los escolares al abordar tareas de aprendizaje.",
        "Diseñar, analizar y reformular tareas de aprendizaje que contribuyan al logro de las expectativas de aprendizaje y a la superación de las limitaciones de aprendizaje.",
        "Diseñar y utilizar instrumentos y procedimientos de recolección, codificación y análisis de la información que permitan evaluar el aprendizaje y la enseñanza.",
        "Implementar sistemáticamente diseños curriculares.",
        "En resumen, los estudiantes tendrán la oportunidad de complementar y profundizar en el conocimiento didáctico necesario para la planificación, puesta en práctica y evaluación de unidades didácticas."
      ],
      "prerrequisitos": "Educación General: English 06\nEducación: Evaluación del aprendizaje · Clima de aula y competencias socioemocionales · Diseño curricular",
      "fijarPrerrequisitos": true,
      "correquisitos": "Práctica Profesional 1",
      "temas": [
        "Currículo y pedagogía",
        "Evaluación educativa"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "70494",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p7"
          ]
        },
        {
          "nrc": "87155",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c69",
      "titulo": "RETOS PEDAGÓGICOS DE LA DISCIPLINA 2",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3104",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-69.webp",
      "descripcion": [
        "El curso “Retos pedagógicos de las disciplinas” tiene como propósito que los estudiantes construyan y afinen una comprensión propia acerca de cómo aprenden las personas y qué es el aprendizaje significativo dentro de un marco participativo, crítico y constructivista. En este curso los estudiantes podrán acercarse a la enseñanza a través del aprendizaje y lograrán comprender que la ciencia de la enseñanza no es lo inverso a la ciencia del aprendizaje, sino que no es posible entender la enseñanza sin entender el aprendizaje (Green, 2014).",
        "Los conocimientos adquiridos les permitirán diseñar un micro-currículo para su propia área de conocimiento en el que sea posible identificar, de manera precisa, unos objetivos de aprendizaje en términos de ideas centrales que deben ser comprendidas por sus potenciales estudiantes para desempeñarse efectivamente en la disciplina. Esto implica no sólo comprender su disciplina, sino aprender a identificar los posibles obstáculos, desafíos y dificultades que se les presentarán a quienes están aprendiendo la disciplina (el área). En particular, exige saber qué es lo que un estudiante debe comprender para estar en capacidad de resolver un reto, proponer o demostrar una respuesta adecuada, poner en práctica un conocimiento o emplear una habilidad, es decir qué es lo que el estudiante debe comprender para hacer un uso deliberado y consciente de los conceptos, de la manera en que estos se usan en la disciplina. Este fin de la enseñanza es el que exige entender (como profesores) cómo están entendiendo sus estudiantes y por qué tienen las dificultades particulares que presentan.",
        "Así, los estudiantes del curso podrán proyectar como profesores una metodología que les permita a sus potenciales estudiantes apropiarse de esas ideas centrales para desempeñarse competentemente en diferentes contextos. Finalmente, estarán en capacidad de planear una evaluación que considere el error como oportunidad de aprendizaje y que valore las acciones de los estudiantes para que ellos mismos, y su profesor, reconozcan sus fortalezas, los aspectos a mejorar y las estrategias puntuales para superar las falencias identificadas.",
        "Los estudiantes que toman este curso lograrán lo descrito arriba gracias a la práctica constante, la reflexión sobre sus propias actividades, el intercambio con sus pares y el uso de la escritura académica para comunicar sus ideas, sus hallazgos y para dar cuenta de su propio proceso de aprendizaje."
      ],
      "prerrequisitos": "Educación General: English 06\nEducación: Retos pedagógicos de la disciplina 1",
      "fijarPrerrequisitos": true,
      "correquisitos": "Práctica Profesional 2",
      "temas": [
        "Currículo y pedagogía",
        "Aprendizaje y desarrollo",
        "Evaluación educativa"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "70495",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p6"
          ]
        }
      ]
    },
    {
      "id": "c68",
      "titulo": "PRÁCTICA PROFESIONAL 1",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3105",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-68.webp",
      "descripcion": [
        "La práctica es un escenario de formación académica y de preparación para el mundo laboral en el cual los estudiantes desarrollan interacciones que enriquecen su dimensión personal, profesional y ética, mientras adquieren y utilizan conocimientos y habilidades necesarios para el ejercicio de la disciplina que estudian. En el caso de las licenciaturas, la práctica pedagógica es el eje fundamental que orienta la formación del futuro maestro, le posibilita la construcción y socialización del saber pedagógico, y le permite la comprensión y apropiación de las dinámicas del aula y su contexto, reconociendo las diferentes dimensiones y modalidades de formación de niños, niñas, adolescentes, jóvenes y adultos. Es así, como las prácticas contribuyen a la formación de un maestro que, desde reflexión sistemática, crítica y ética de su acción pedagógica, emprende innovaciones que le ayudan mejorar y garantizar los aprendizajes de sus estudiantes1, así como formar ciudadanos autónomos, pacíficos, incluyentes y participativos, orientados por un sentido de justicia y responsabilidad social. Entendemos la práctica como un espacio para aprender a enseñar y a investigar, la oportunidad de analizar modelos de enseñanza de otros colegas, conocer la cotidianidad de la escuela y un medio para afianzar el compromiso político y social con la educación.",
        "La práctica profesional está orientada hacia el análisis e integración de la multiplicidad de dimensiones del mundo escolar y de la intervención pedagógica para desarrollar el juicio experto del docente: las dinámicas de aprendizaje y enseñanza relacionadas con la práctica intencionada en el aula, los espacios y recursos para el aprendizaje, la escuela y su contexto, la cultura institucional, el clima escolar, la responsabilidad ética del docente y el sentido social y político de la educación. Por consiguiente, desarrollar el juicio experto del docente implica tomar conciencia de cuáles son las acciones y “movidas” pedagógicas que mejor se ajustan a su disciplina (el área); anticipar los posibles errores en los conceptos y en los procedimientos; identificar y analizar las soluciones incorrectas, alternativas o creativas (en vez de descartarlas o sólo juzgarlas); conocer las ideas que no están considerando sus estudiantes, entender cómo están entendiendo ellos y anticipar posibles malentendidos y sus confusiones; generar un ambiente cálido en el que priman el apoyo y el cuidado para que los estudiantes puedan explorar, equivocarse y sentirse motivados; y asegurar los recursos, estrategias y planeación que aseguren que se maximiza el tiempo para el aprendizaje."
      ],
      "prerrequisitos": "Educación General: English 06\nEducación: Lab. la educación en Colombia · Lab el sentido de la educación · Práctica formativa 3 · El sentido de la educación · La educación en Colombia",
      "correquisitos": "Retos pedagógicos de la disciplina 1",
      "observaciones": "Es necesario haber cursado el 80% de los cursos disciplinares.",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "70496",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p15"
          ]
        },
        {
          "nrc": "87156",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p10"
          ]
        }
      ]
    },
    {
      "id": "c67",
      "titulo": "PRÁCTICA PROFESIONAL 2",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3106",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-67.webp",
      "descripcion": [
        "La práctica es un escenario de formación académica y de preparación para el mundo laboral en el cual los estudiantes participan en interacciones que enriquecen su dimensión personal, profesional y ética, para profundizar y ampliar los conocimientos, habilidades y actitudes necesarios para el ejercicio de la docencia. En el caso de las licenciaturas, la práctica pedagógica es el eje fundamental que orienta la formación del maestro, le posibilita la construcción y socialización del saber pedagógico, y le permite la comprensión y apropiación de las dinámicas del aula y su contexto, reconociendo las diferentes dimensiones y modalidades de formación de sus estudiantes. Así, las prácticas contribuyen a la formación de un maestro que, desde la reflexión sistemática, crítica y ética de su acción pedagógica, emprende innovaciones que le ayudan mejorar y garantizar los aprendizajes de sus estudiantes, así como formar ciudadanos autónomos, pacíficos, incluyentes y participativos, orientados por un sentido de justicia y responsabilidad social. Entendemos la práctica como un espacio para aprender a enseñar y a investigar, y como la oportunidad de analizar modelos de enseñanza de otros colegas, conocer la cotidianidad de la escuela y un medio para afianzar el compromiso político y social con la educación. La práctica profesional está orientada hacia el análisis e integración de la multiplicidad de dimensiones del mundo escolar y de la intervención pedagógica para desarrollar el juicio experto del docente: las dinámicas de aprendizaje y enseñanza relacionadas con la práctica intencionada en el aula, los espacios y recursos para el aprendizaje, la escuela y su contexto, la cultura institucional, el clima escolar, la responsabilidad ética del docente y el sentido social y político de la educación. Por consiguiente, desarrollar el juicio experto del docente implica tomar conciencia de cuáles son las acciones y “movidas” pedagógicas que mejor se ajustan a su disciplina (el área); anticipar los posibles errores en los conceptos y en los procedimientos; identificar y analizar las soluciones incorrectas, alternativas o creativas (en vez de descartarlas o sólo juzgarlas); conocer las ideas que no están considerando sus estudiantes, entender cómo están entendiendo ellos y anticipar posibles malentendidos y sus confusiones; generar un ambiente cálido en el que priman el apoyo y el cuidado para que los estudiantes puedan explorar, equivocarse y sentirse motivados; y asegurar los recursos, estrategias y planeación que aseguren que se maximiza el tiempo para el aprendizaje.",
        "Desarrollar las competencias necesarias para ejercer de manera autónoma una docencia intencionada en la que los conocimientos, la observación, la planeación y la reflexión les permita asumir los retos profesionales en los contextos educativos."
      ],
      "prerrequisitos": "Educación: Práctica profesional 1",
      "fijarPrerrequisitos": true,
      "correquisitos": "Retos pedagógicos de la disciplina 2",
      "observaciones": "Es necesario haber cursado el 100% de los cursos disciplinares.",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "70497",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p11"
          ]
        }
      ]
    },
    {
      "id": "c66",
      "oculto": true,
      "titulo": "EL SENTIDO DE LA EDUCACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3107",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-66.webp",
      "descripcion": [
        "El curso El Sentido de la Educación permite a los estudiantes analizar críticamente y asumir una postura sobre el sentido ético y político de la educación en conexión con su profesión docente. Este curso aporta al propósito de formación socio humanística y científica de la Universidad de los Andes desde un enfoque crítico e integrador. Bajo este marco, el diseño pedagógico y didáctico del curso está orientado a que los y las estudiantes se sensibilicen y amplíen su comprensión sobre la educación, especialmente sobre las problemáticas, las tensiones y los retos que trae consigo para el país y su crecimiento profesional. Concretamente, el laboratorio de este curso tiene como propósito desarrollar una aproximación sistemática a los principios, trabajos y diversas experiencias que permiten pensar el sentido de la educación que se está produciendo en el país, mediante la observación, registro, codificación y análisis de ambientes de aprendizaje, prácticas pedagógicas y procesos del desarrollo humano que se llevan a cabo en diversas regiones e instituciones educativas."
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82473",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "8:00 AM",
              "fin": "10:50 AM"
            }
          ],
          "profesores": [
            "p12"
          ]
        }
      ]
    },
    {
      "id": "c65",
      "oculto": true,
      "titulo": "LA EDUCACIÓN EN COLOMBIA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3108",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-65.webp",
      "descripcion": [
        "Que la educación sea un componente clave para el desarrollo de los individuos y las naciones es el resultado de un proceso histórico de luchas por adquirir un derecho que no siempre se consideró como tal. En este curso analizamos, desde la perspectiva del derecho a la educación, cómo se ha configurado, pero también abrimos una discusión sobre algunas de las principales controversias que son la base para estructurar la política pública contemporánea. Por medio de debates grupales y un proyecto de indagación individual, los estudiantes en este curso podrán introducirse al campo de la educación en Colombia y desarrollar una lectura crítica, reflexiva y ligada a su propia trayectoria educativa."
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82474",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "8:00 AM",
              "fin": "10:50 AM"
            }
          ],
          "profesores": [
            "p7"
          ]
        }
      ]
    },
    {
      "id": "c64",
      "titulo": "CURRÍCULO Y PEDAGOGÍA",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4017",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-64.webp",
      "descripcion": [
        "El propósito de este curso es introducir a las y los estudiantes en conceptos, debates y prácticas clave del campo de la educación. El curso se teje alrededor de dos preguntas centrales: ¿para qué educamos? y, ¿cómo educamos? Para responder a estas preguntas, se analizan diversos aportes del pensamiento curricular y pedagógico. En ocasiones se ha entendido el concepto de currículo únicamente como planes de estudio, muchas veces impuestos de forma externa; esta comprensión ha limitado la atención que se presta a las otras dimensiones de lo curricular y ha distanciado a los actores educativos de su papel fundamental como agentes constructores del currículo. En este curso se analizan de manera crítica y propositiva diferentes perspectivas curriculares y la manera como éstas permiten redefinir el concepto de currículo. Se entretejen aportes desde el pensamiento pedagógico para reflexionar sobre la relación entre lo curricular y lo pedagógico, y expandir la aproximación al análisis de la práctica educativa. A partir de esto, el curso busca que los participantes: reflexionen acerca de y reconstruyan sus propios conceptos y perspectivas sobre el currículo y la pedagogía; generen un compromiso con su rol personal como pedagogos y agentes constructores de currículo; evalúen currículos y prácticas pedagógicas de manera crítica y sustentada; y propongan acciones de transformación de sus propios contextos educativos."
      ],
      "temas": [
        "Currículo y pedagogía"
      ],
      "obligatoriaEn": [
        "Todos los posgrados"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85565",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "pmwut82suzys"
          ],
          "nota": "Convenio Cúcuta"
        },
        {
          "nrc": "87157",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p17"
          ],
          "nota": "Particulares"
        },
        {
          "nrc": "87158",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [],
          "nota": "Convenio Chocó"
        }
      ]
    },
    {
      "id": "c63",
      "oculto": true,
      "titulo": "MÉTODOS CUALITATIVOS DE INVESTIGACIÓN",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4027",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-63.webp",
      "descripcion": [
        "El propósito de este curso es introducir al estudiante a los diseños y métodos de investigación cualitativa en educación. Discutiremos las características generales de la investigación cualitativa y exploraremos diferentes métodos de investigación, tales como estudios de caso, etnografía, investigación acción, y veremos estrategias de recolección de información concretas como entrevistas, grupos focales, observaciones, análisis de documentos, entre otros. Exploraremos diferentes alternativas para analizar la información recolectada para un estudio de investigación cualitativa. Para ello, conoceremos las perspectivas y formas de hacer análisis cualitativa, veremos diferentes maneras de codificar datos cualitativos, como visualizar y organizar datos cualitativos, como generar interpretaciones y conclusiones con rigor y calidad, y finalmente como preparar y presentar los resultados de una investigación."
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Investigación (semipresencial)",
        "Doctorado en Educación"
      ],
      "electivaEn": [
        "Maestría en Educación – Profundización (semipresencial)",
        "Maestría en Educación – Profundización (virtual)",
        "Especialización en Innovación Curricular y Pedagógica",
        "Especialización en Liderazgo y Política Educativa"
      ],
      "secciones": [
        {
          "nrc": "82475",
          "horario": [
            {
              "dia": "SÁBADO",
              "inicio": "10:00 AM",
              "fin": "12:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c62",
      "oculto": true,
      "titulo": "INVESTIGACIÓN EN EDUCACIÓN POSGRADOS",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4047",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-62.webp",
      "descripcion": [
        "Brindar una panorámica histórica y filosófica de la configuración de la investigación educativa en relación con la práctica pedagógica. Dar a conocer los elementos y pasos o etapas más importantes de la práctica de la investigación para el mejoramiento de la educación y la pedagogía. Establecer las diferencias y características de los métodos cualitativos, cuantitativos y mixtos para le investigación en educación y pedagogía. Problematizar el alcance, las posibilidades y limitaciones de la investigación para el mejoramiento y la transformación de la práctica pedagógica."
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Investigación (semipresencial)",
        "Doctorado en Educación"
      ],
      "electivaEn": [
        "Maestría en Educación – Profundización (semipresencial)",
        "Maestría en Educación – Profundización (virtual)",
        "Especialización en Innovación Curricular y Pedagógica",
        "Especialización en Liderazgo y Política Educativa"
      ],
      "secciones": [
        {
          "nrc": "83159",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "c61",
      "oculto": true,
      "titulo": "GESTIÓN Y LIDERAZGO DEL CAMBIO EDUCATIVO",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "compartido",
      "codigo": "EDUC-4062",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-61.webp",
      "descripcion": [
        "Este curso explora las teorías y prácticas contemporáneas en liderazgo educativo, con un enfoque en su aplicación en los contextos colombiano y latinoamericano. Los participantes explorarán diversas teorías de liderazgo en el ámbito educativo, tales como el liderazgo transformacional, liderazgo distribuido, liderazgo pedagógico, entre otras. A lo largo del programa, tendrán la oportunidad de examinar y desarrollar estrategias y prácticas clave para la gestión del cambio institucional, incluyendo:",
        "-Comprensión del contexto como elemento clave del cambio.",
        "-Construcción de una visión y metas colectivas.",
        "-Desarrollo profesional docente y fomento del liderazgo distribuido.",
        "-Diseño y gestión de proyectos de inclusión, equidad y mejora de la calidad educativa.",
        "-Fomento de una cultura colaborativa y de confianza relacional con docentes, familias y otros grupos de interés.",
        "-Comunicación para el cambio.",
        "-Evaluación del desempeño.",
        "El curso combina estudios de caso, ejercicios prácticos y trabajo colaborativo para asegurar que los participantes puedan aplicar lo aprendido directamente en sus contextos institucionales."
      ],
      "concentraciones": [
        "Liderazgo y Política Educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [
        "Todos los posgrados"
      ],
      "secciones": [
        {
          "nrc": "84193",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p5"
          ]
        }
      ]
    },
    {
      "id": "c60",
      "oculto": true,
      "titulo": "EDUCACIÓN, CONFLICTO Y PAZ",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4063",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-60.webp",
      "descripcion": [
        "Este curso ofrece una mirada introductoria y crítica al campo de estudios sobre educación y conflicto armado, explorando la relación entre la violencia, los sistemas educativos y las oportunidades de construcción de paz. A partir del contexto colombiano y de debates internacionales, el curso examina: ¿Cómo se garantiza el derecho a la educación en contextos marcados por la violencia? y ¿Cómo la educación puede contribuir a la construcción de paz? El curso se estructura alrededor de los conceptos centrales del campo, el análisis de experiencias educativas en medio del conflicto y las posibilidades de una educación para la paz, con énfasis en los ejes de redistribución, reconocimiento, representación y reconciliación en el contexto colombiano actual"
      ],
      "concentraciones": [
        "Bienestar, Convivencia y Justicia Social"
      ],
      "obligatoriaEn": [],
      "electivaEn": [
        "Todos los posgrados"
      ],
      "secciones": [
        {
          "nrc": "84466",
          "horario": [
            {
              "dia": "SÁBADO",
              "inicio": "7:00 AM",
              "fin": "9:50 AM"
            }
          ],
          "profesores": [
            "p25",
            "p26"
          ]
        }
      ]
    },
    {
      "id": "c59",
      "oculto": true,
      "titulo": "PENSAMIENTO CRÍTICO EN EDUCACIÓN",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4102",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-59.webp",
      "descripcion": [
        "Objetivos del curso",
        "El curso busca generar una reflexión crítica acerca de lo que es y de lo que implica la búsqueda de la generación de pensamiento crítico por medio de la educación, y de la variedad de enfoques existentes y de las herramientas que proponen. Asimismo, busca que los estudiantes construyan algunas herramientas propias que les ayuden a promover y/o estudiar la promoción de pensamiento crítico en pedagogía."
      ],
      "concentraciones": [
        "Innovación Curricular y Pedagógica"
      ],
      "obligatoriaEn": [],
      "electivaEn": [
        "Todos los posgrados"
      ],
      "secciones": [
        {
          "nrc": "84191",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p17"
          ]
        }
      ]
    },
    {
      "id": "c58",
      "oculto": true,
      "titulo": "CALIDAD DE LAS INTERACCIONES EN LA PRIMERA INFANCIA",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "compartido",
      "codigo": "EDUC-4115",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-58.webp",
      "descripcion": [],
      "concentraciones": [
        "Desarrollo y Educación Inicial"
      ],
      "obligatoriaEn": [],
      "electivaEn": [
        "Todos los posgrados"
      ],
      "secciones": [
        {
          "nrc": "83279",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p11",
            "p6"
          ]
        }
      ]
    },
    {
      "id": "c57",
      "titulo": "TESIS 2",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4207",
      "creditos": 6,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-57.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Tesis 1",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82476",
          "horario": [],
          "profesores": [
            "p16"
          ]
        }
      ]
    },
    {
      "id": "c56",
      "titulo": "TRABAJO DE GRADO I",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "investigacion",
      "codigo": "EDUC-4210",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-56.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Investigación en educación posgrados",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Investigación (semipresencial)"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "81032",
          "horario": [],
          "profesores": [
            "p15"
          ]
        },
        {
          "nrc": "81035",
          "horario": [],
          "profesores": [
            "p16"
          ]
        },
        {
          "nrc": "83905",
          "horario": [],
          "profesores": [
            "p12"
          ]
        },
        {
          "nrc": "83906",
          "horario": [],
          "profesores": [
            "p9",
            "p13"
          ]
        }
      ]
    },
    {
      "id": "c55",
      "titulo": "TRABAJO DE GRADO II",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "investigacion",
      "codigo": "EDUC-4209",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-55.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Trabajo de grado I",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Investigación (semipresencial)"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "78397",
          "horario": [],
          "profesores": [
            "pmwut82sxdtl"
          ]
        },
        {
          "nrc": "81041",
          "horario": [],
          "profesores": [
            "p11"
          ]
        },
        {
          "nrc": "78399",
          "horario": [],
          "profesores": [
            "p10"
          ]
        },
        {
          "nrc": "63310",
          "horario": [],
          "profesores": [
            "p6"
          ]
        },
        {
          "nrc": "81038",
          "horario": [],
          "profesores": [
            "p16"
          ]
        },
        {
          "nrc": "87525",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87526",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c36",
      "titulo": "PROYECTO INNOVACIÓN EDUCATIVA I",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "profundizacion",
      "codigo": "EDUC-4211",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-36.webp",
      "descripcion": [
        "Este curso tiene como propósito enfrentar a las y los estudiantes a una experiencia de diseño de una innovación educativa orientada al mejoramiento de su propia práctica, de la práctica de otros educadores o de prácticas institucionales. Para lograrlo, se apropian de un marco de innovación educativa que les permite intervenir críticamente en contextos de educación formal, no formal o informal, promoviendo ambientes de aprendizaje efectivos, participativos, reflexivos y críticos. Este propósito se sustenta en la comprensión de la innovación educativa como un proceso deliberado y planificado de solución de problemas, que busca mejorar la calidad del aprendizaje mediante la superación de enfoques tradicionales de enseñanza (UNESCO, 2016). Como eje metodológico se incorpora el Pensamiento de Diseño (Design Thinking), una estrategia centrada en las personas, que promueve la creatividad, la empatía y la colaboración como vías para resolver problemas complejos (Peralta, 2020; Videla et al., 2024). Esta metodología permite a los futuros innovadores/as educativos/as comprender profundamente las necesidades reales de quienes participan en los procesos de enseñanza-aprendizaje —estudiantes, docentes o equipos de apoyo— y diseñar soluciones pertinentes a partir de un enfoque humanizado e inclusivo."
      ],
      "prerrequisitos": "Educación: Currículo y pedagogía",
      "temas": [
        "Innovación educativa"
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Profundización (semipresencial)",
        "Maestría en Educación – Profundización (virtual)"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "78608",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87337",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87329",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87330",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87331",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87332",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87333",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87334",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87335",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87336",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c35",
      "titulo": "PROYECTO INNOVACIÓN EDUCATIVA II",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "profundizacion",
      "codigo": "EDUC-4212",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-35.webp",
      "descripcion": [
        "Este curso tiene como propósito enfrentar a las y los estudiantes a una experiencia de diseño de una innovación educativa orientada al mejoramiento de su propia práctica, de la práctica de otros educadores o de prácticas institucionales. Para lograrlo, se apropian de un marco de innovación educativa que les permite intervenir críticamente en contextos de educación formal, no formal o informal, promoviendo ambientes de aprendizaje efectivos, participativos, reflexivos y críticos. Este propósito se sustenta en la comprensión de la innovación educativa como un proceso deliberado y planificado de solución de problemas, que busca mejorar la calidad del aprendizaje mediante la superación de enfoques tradicionales de enseñanza (UNESCO, 2016). Como eje metodológico se incorpora el Pensamiento de Diseño (Design Thinking), una estrategia centrada en las personas, que promueve la creatividad, la empatía y la colaboración como vías para resolver problemas complejos (Peralta, 2020; Videla et al., 2024). Esta metodología permite a los futuros innovadores/as educativos/as comprender profundamente las necesidades reales de quienes participan en los procesos de enseñanza-aprendizaje —estudiantes, docentes o equipos de apoyo— y diseñar soluciones pertinentes a partir de un enfoque humanizado e inclusivo."
      ],
      "prerrequisitos": "Educación: Proyecto innovación educativa I",
      "temas": [
        "Innovación educativa"
      ],
      "obligatoriaEn": [
        "Maestría en Educación – Profundización (semipresencial)",
        "Maestría en Educación – Profundización (virtual)"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "80458",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p10"
          ]
        }
      ]
    },
    {
      "id": "c34",
      "oculto": true,
      "titulo": "INTERACCIONES EN EL AULA: OBSERVAR PARA TRANSFORMAR",
      "categoria": "posgrado",
      "tipo": "ESP",
      "codigo": "EDUC-5000",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/course-34.webp",
      "descripcion": [
        "Este es un curso metodológico que brinda a las/los estudiantes la posibilidad de aprender herramientas útiles para enriquecer su comprensión sobre tipo de relaciones en el aula que favorecen o no los procesos formativos y de enseñanza-aprendizaje. El curso capacita a sus participantes en la identificación y caracterización de algunos aspectos clave de la práctica pedagógica. De esta capacitación se derivan algunas recomendaciones y aplicaciones para la práctica docente los/las participantes. Para esto, los y las estudiantes observan y analizan algunas interacciones en el aula del banco de experiencias de la Facultad de Educación."
      ],
      "observaciones": "PARA ESTUDIANTES DE LAS ESPECIALIZACIONES Y QUIENES SE ENCUENTRE EN DOBLE PROGRAMA CON LA MAESTRÍA",
      "obligatoriaEn": [],
      "electivaEn": [
        "Especialización en Liderazgo y Política Educativa",
        "Especialización en Innovación Curricular y Pedagógica"
      ],
      "secciones": [
        {
          "nrc": "83280",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p2"
          ]
        }
      ]
    },
    {
      "id": "c33",
      "titulo": "EXPERIENCIA DE INVESTIGACIÓN",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6002",
      "creditos": 6,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-33.webp",
      "descripcion": [],
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82477",
          "horario": [],
          "profesores": [
            "p18"
          ]
        }
      ]
    },
    {
      "id": "c32",
      "titulo": "ELABORACIÓN DE PROPUESTA I",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6006",
      "creditos": 6,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-32.webp",
      "descripcion": [],
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "81211",
          "horario": [],
          "profesores": [
            "p7"
          ]
        },
        {
          "nrc": "81206",
          "horario": [],
          "profesores": [
            "p8"
          ]
        },
        {
          "nrc": "83909",
          "horario": [],
          "profesores": [
            "p18"
          ]
        }
      ]
    },
    {
      "id": "c28",
      "titulo": "ELABORACIÓN DE PROPUESTA II",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6012",
      "creditos": 6,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-28.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: Inglés doctorados 2\nEducación: Elaboración de propuesta I",
      "observaciones": "2",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "78427",
          "horario": [],
          "profesores": [
            "p15"
          ]
        },
        {
          "nrc": "83911",
          "horario": [],
          "profesores": [
            "p9"
          ]
        },
        {
          "nrc": "87519",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "78430",
          "horario": [],
          "profesores": [
            "p18"
          ]
        },
        {
          "nrc": "87520",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c23",
      "oculto": true,
      "titulo": "INVESTIGACIÓN DOCTORAL EN CURSO",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6031",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-23.webp",
      "descripcion": [],
      "prerrequisitos": "SOLO SE INSCRIBE CON APROBACIÓN DEL COMITÉ DE POSGRADOS.",
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82481",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c22",
      "titulo": "COLOQUIO DE INVESTIGACIÓN I",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6040",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-22.webp",
      "descripcion": [
        "El Coloquio de Investigación Doctoral de la Facultad de Educación de la Universidad de los Andes es un espacio concebido para el diálogo académico riguroso, el cuestionamiento crítico y la construcción colectiva de conocimiento. Este escenario reúne de manera secuencial a los doctorandos que se encuentran cursando desde el primero hasta el tercer ciclo del programa, con el propósito de acoger y consolidar una comunidad académica que reflexiona y actúa en torno a diferentes fenómenos y problemas del campo de la educación.",
        "Por esta razón, el Coloquio es un espacio genuinamente interdisciplinar que se sitúa dentro de las diversas líneas de especialidad de la Facultad, tales como: currículo y pedagogía, filosofía de la educación, formación docente, prácticas de aula, calidad educativa, políticas educativas, ética de la educación, educación ciudadanía y socioemocional, educación matemática, educación para el bilingüismo, inclusión y diversidad, entre otras. La investigación doctoral en educación no solo se orienta a la producción de saber especializado, sino también a la consolidación de redes de colaboración intelectual comprometidas con la justicia, la inclusión, el rigor y la diversidad epistemológica.",
        "Dada la naturaleza diversa de los temas y de los participantes, este programa sirve de orientación general y es co-construido de manera participativa con el grupo de estudiantes doctorales. De esta manera, el cronograma y los énfasis temáticos se adaptan cada semestre para responder de forma directa a las necesidades específicas de aprendizaje, avances y hitos académicos de los doctorandos matriculados."
      ],
      "observaciones": "5",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "53402",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c21",
      "titulo": "COLOQUIO DE INVESTIGACIÓN II",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6041",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-21.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Coloquio de investigación I",
      "observaciones": "3",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "56710",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c20",
      "titulo": "COLOQUIO DE INVESTIGACIÓN III",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6042",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-20.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Coloquio de investigación II",
      "observaciones": "5",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "78606",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c19",
      "titulo": "COLOQUIO DE INVESTIGACIÓN IV",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6043",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-19.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Coloquio de investigación III",
      "observaciones": "3",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "66242",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c18",
      "titulo": "COLOQUIO DE INVESTIGACIÓN V",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6044",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-18.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Coloquio de investigación IV",
      "observaciones": "3",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "67511",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c17",
      "titulo": "COLOQUIO DE INVESTIGACIÓN VI",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6045",
      "creditos": 1,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/course-17.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Coloquio de investigación V",
      "observaciones": "5",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "50203",
          "horario": [
            {
              "dia": "VIERNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "c16",
      "titulo": "INVESTIGACIÓN DOCTORAL I",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6050",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-16.webp",
      "descripcion": [],
      "prerrequisitos": "Todos estos: Inglés doctorados 2 · Elaboración de propuesta II · Examen comprensivo · Prueba capacidad investigativa · Avanzado investigación cualitativa · Avanzado investigación cuantitativa",
      "fijarPrerrequisitos": true,
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "81214",
          "horario": [],
          "profesores": [
            "p10"
          ]
        },
        {
          "nrc": "81216",
          "horario": [],
          "profesores": [
            "p5"
          ]
        },
        {
          "nrc": "87522",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "87524",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c12",
      "titulo": "INVESTIGACIÓN DOCTORAL II",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6051",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-12.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Investigación doctoral I · Prueba capacidad investigativa",
      "observaciones": "2",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "81220",
          "horario": [],
          "profesores": [
            "p10"
          ]
        },
        {
          "nrc": "81221",
          "horario": [],
          "profesores": [
            "pmwut82suzys"
          ]
        },
        {
          "nrc": "78420",
          "horario": [],
          "profesores": [
            "p17"
          ]
        }
      ]
    },
    {
      "id": "c8",
      "oculto": true,
      "titulo": "PASANTÍA DOCTORAL",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6060",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-8.webp",
      "descripcion": [],
      "prerrequisitos": "HABER APROBADO TODOS LOS CURSOS DE LOS CICLOS 1 Y 2. INGLÉS PARA DOCTORADO 2 APROBADO.",
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "82482",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c7",
      "titulo": "EXAMEN COMPRENSIVO",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6970",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-7.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Preparación examen comprensivo",
      "observaciones": "5",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "46894",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c6",
      "titulo": "PRUEBA CAPACIDAD INVESTIGATIVA",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6971",
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-6.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Curso avan. invest. doctoral · Elaboración de propuesta II · Examen comprensivo · EDUC 6992",
      "correquisitos": "Elaboración de Propuesta 2 o Inscribir Por A Parte",
      "observaciones": "6",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "43707",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c5",
      "titulo": "PREPARACIÓN EXAMEN COMPRENSIVO",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6972",
      "creditos": 2,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-5.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: Inglés doctorados 1",
      "observaciones": "15",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Doctorado en Educación"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "46270",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "c4",
      "titulo": "SUSTENTACIÓN DE TESIS DOCTORAL",
      "categoria": "posgrado",
      "tipo": "DOC",
      "codigo": "EDUC-6990",
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/course-4.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: Inglés doctorados 3\nEducación: Pasantía doctoral · Investigación doctoral II",
      "correquisitos": "Inglés para Doctorado 3",
      "observaciones": "2",
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "81044",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "70244",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "83914",
          "horario": [],
          "profesores": []
        },
        {
          "nrc": "81226",
          "horario": [],
          "profesores": []
        }
      ]
    },
    {
      "id": "cmwut82sue8r",
      "titulo": "ESTADÍSTICA PARA EDUCADORES",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2010",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2010.webp",
      "descripcion": [
        "El curso busca que, al finalizar, les estudiantes hayan desarrollado las capacidades necesarias para:",
        "Comprender reportes de investigación cuantitativa en educación",
        "Leer críticamente reportes de investigación cuantitativa en educación",
        "Diseñar estudios cuantitativos de alcance pequeño en educación, especialmente investigación en el aula",
        "Recoger y analizar datos cuantitativos en estudios educativos.",
        "Reportar estudios cuantitativos de alcance pequeño en educación"
      ],
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "86596",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p9"
          ]
        }
      ]
    },
    {
      "id": "cmwut82suk90",
      "titulo": "DESARROLLO HUMANO Y EDUCACIÓN",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2012",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2012.webp",
      "descripcion": [
        "Las últimas dos décadas de investigación en varias disciplinas han cambiado nuestra comprensión del desarrollo humano. Hoy las evidencias indican que los diferentes dominios del desarrollo (social, emocional, cognitivo) están entrelazados: la expresión de nuestra estructura genética y una parte significativa del desarrollo de nuestro cerebro dependen de nuestras experiencias en el mundo y de las relaciones que establecemos a lo largo de la vida. También sabemos que el aprendizaje puede promoverse efectivamente en ambientes enriquecidos y estimulantes en los que priman las relaciones de cuidado con apoyo emocional y social. Uno de los retos que hoy tenemos es incorporar ese conocimiento a las prácticas, programas y políticas educativas para asegurar que todos los niños y jóvenes puedan desarrollar plenamente su potencial. Tanto los psicólogos como los profesores son fundamentales en la creación de ambientes educativos en los que se use e incorpore lo que indica la evidencia para asegurar el desarrollo de todos los niños y jóvenes. Por esta razón, en este curso los estudiantes de educación conocerán y comprenderán los principales resultados de la investigación en desarrollo humano para que puedan incorporarlos a su práctica docente y construir ambientes de aprendizaje efectivos. De la misma manera, los estudiantes de otras disciplinas podrán aproximarse a los retos pedagógicos que les plantea el desarrollo y aportar a la calidad de los procesos de enseñanza y aprendizaje. Antes que aprender una secuencia de logros en el desarrollo, el curso está diseñado para pensar el desarrollo y su relación con el aprendizaje y la práctica docente. Este es un curso interdisciplinario, en el que la convergencia de dos de las disciplinas centrales a las ciencias del desarrollo humano aporta a la formación de los estudiantes"
      ],
      "temas": [
        "Aprendizaje y desarrollo",
        "Educación inicial"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "86597",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p11",
            "p6"
          ]
        }
      ]
    },
    {
      "id": "cmwut82sueva",
      "titulo": "RAZONAMIENTO LÓGICO MATEMÁTICO EN EDUCACIÓN INICIAL",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2021",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2021.webp",
      "descripcion": [
        "El curso Razonamiento lógico matemático en educación infantil busca contribuir al conocimiento matemático y didáctico de los profesores a cargo del aprendizaje de las matemáticas en ese nivel educativo."
      ],
      "temas": [
        "Matemáticas y STEM",
        "Educación inicial"
      ],
      "obligatoriaEn": [
        "Licenciatura en Educación Infantil"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85751",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p8"
          ]
        }
      ]
    },
    {
      "id": "cmwut82su9fw",
      "titulo": "DISEÑO CURRICULAR",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2102",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2102.webp",
      "descripcion": [
        "Al finalizar el curso los estudiantes estarán en capacidad de pensar críticamente el marco del diseño de un currículo, y participar de ejercicios de diseño curricular en los que tengan que poner en práctica propuestas educativas que partan del reconocimiento del contexto institucional, los ritmos de aprendizajes y la diversidad de sus estudiantes. También se espera que hayan construido un concepto del currículo y hayan comprendido que éste debe ser el producto de decisiones que toma el maestro desde una lectura comprensiva de las dimensiones políticas y éticas de la educación.",
        "En consecuencia, el curso se configura como un espacio en el cual los estudiantes adelantan un ejercicio de diseño curricular con el que materializan herramientas conceptuales y metodológicas que han apropiado, conscientes de que parte del reto de transformar las prácticas pedagógicas está en la planeación e implementación de currículos retadores, pertinentes y articulados con las metas institucionales y las necesidades de los estudiantes."
      ],
      "prerrequisitos": "Educación: Teorías y retos del aprendizaje",
      "temas": [
        "Currículo y pedagogía"
      ],
      "obligatoriaEn": [
        "Licenciatura en Artes",
        "Licenciatura en Biología",
        "Licenciatura en Educación Infantil",
        "Licenciatura en Español y Filología",
        "Licenciatura en Filosofía",
        "Licenciatura en Física",
        "Licenciatura en Historia",
        "Licenciatura en Matemáticas",
        "Licenciatura en Química"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85967",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "pmwut82suzys"
          ]
        }
      ]
    },
    {
      "id": "cmwut82svhaf",
      "titulo": "PROBABILIDAD ESCOLAR",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2204",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2204.webp",
      "descripcion": [
        "El curso de Probabilidad escolar se desarrolla en dos partes. En la primera parte, se abordan los conceptos, procedimientos, representaciones y fenómenos asociados a la probabilidad, conforme a los Estándares Básicos de Competencias en Matemáticas. Allí, se busca que los estudiantes se apropien del contenido y lo usen para la resolución de problemas contextualizados. En la segunda parte, se proporcionan conceptos y técnicas para la planificación de clases de probabilidad escolar en los diferentes niveles educativos."
      ],
      "prerrequisitos": "Educación General: Precálculo",
      "fijarPrerrequisitos": true,
      "temas": [
        "Matemáticas y STEM"
      ],
      "obligatoriaEn": [
        "Licenciatura en Matemáticas"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85490",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    },
    {
      "id": "cmwut82svihz",
      "titulo": "EDUCACIÓN MATEMÁTICA 1",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-2205",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-2205.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: Precálculo",
      "temas": [
        "Matemáticas y STEM"
      ],
      "obligatoriaEn": [
        "Licenciatura en Matemáticas"
      ],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "85968",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p8",
            "pmwut82svp48"
          ]
        }
      ]
    },
    {
      "id": "cmwut82svyl0",
      "titulo": "RETOS PEDAGÓGICOS DE LAS DISCIPLINAS 1 - DOBLE PROGRAMA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3109",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-3109.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: Inglés 3 o English 06",
      "temas": [
        "Currículo y pedagogía",
        "Evaluación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84559",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p7"
          ]
        }
      ]
    },
    {
      "id": "cmwut82sw3uc",
      "titulo": "RETOS PEDAGÓGICOS DE LAS DISCIPLINAS 2 - DOBLE PROGRAMA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3110",
      "creditos": 3,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-3110.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Retos pedagógicos de las disciplinas 1 - doble programa",
      "temas": [
        "Currículo y pedagogía",
        "Aprendizaje y desarrollo",
        "Evaluación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "84561",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p6"
          ]
        }
      ]
    },
    {
      "id": "cmwut82swz30",
      "titulo": "PRÁCTICA PROFESIONAL 1 - DOBLE PROGRAMA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3113",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-3113.webp",
      "descripcion": [],
      "prerrequisitos": "Educación General: English 06\nEducación: Lab. la educación en Colombia · Lab el sentido de la educación · Práctica formativa 3 · El sentido de la educación · La educación en Colombia",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87580",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p15"
          ]
        },
        {
          "nrc": "87527",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p15"
          ]
        }
      ]
    },
    {
      "id": "cmwut82swjil",
      "titulo": "PRÁCTICA PROFESIONAL 2 - DOBLE PROGRAMA",
      "categoria": "pregrado",
      "tipo": "LIC",
      "codigo": "EDUC-3114",
      "creditos": 10,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-3114.webp",
      "descripcion": [],
      "prerrequisitos": "Educación: Práctica profesional 1 - doble programa",
      "temas": [
        "Práctica docente"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87581",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p11"
          ]
        },
        {
          "nrc": "87528",
          "horario": [
            {
              "dia": "MIÉRCOLES",
              "inicio": "2:00 PM",
              "fin": "4:50 PM"
            }
          ],
          "profesores": [
            "p11"
          ]
        }
      ]
    },
    {
      "id": "cmwut82swn3w",
      "titulo": "MÉTODOS CUANTITATIVOS DE INVESTIGACIÓN",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4026",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-4026.webp",
      "descripcion": [
        "Diversas tradiciones de investigación en educación y ciencias sociales han presentado los métodos cuantitativos y cualitativos como enfoques antagónicos. Mientras los primeros suelen asociarse con el análisis descriptivo e inferencial de patrones y relaciones entre variables, los segundos privilegian aproximaciones comprensivas y contextuales de los fenómenos. No obstante, esta oposición resulta reduccionista, pues ambos enfoques constituyen formas complementarias de aproximarse a los sistemas y procesos educativos. En este marco, el curso se concentra en el potencial que tienen los métodos cuantitativos para describir, analizar e interpretar la realidad educativa con rigor empírico.",
        "Asimismo, enfatiza que la atribución de causalidad no se deriva automáticamente de los modelos estadísticos, sino que exige diseños de investigación sólidos, supuestos explícitos y una reflexión metodológica cuidadosa.",
        "Como promesa de valor, el curso no profundiza en las bases matemáticas formales que sustentan las técnicas estadísticas. En cambio, prioriza una comprensión conceptual y aplicada de los principales métodos cuantitativos y su pertinencia para responder distintas preguntas de investigación. Se busca que los estudiantes desarrollen las competencias necesarias para interpretar literatura académica basada en evidencia cuantitativa, analizar críticamente sus resultados y discutir sus alcances y limitaciones. Asimismo, el curso promueve la aplicación de estas herramientas mediante el trabajo con datos reales, fomentando una interpretación rigurosa y una comunicación clara de los hallazgos."
      ],
      "temas": [
        "Investigación educativa"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "86598",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p16"
          ]
        }
      ]
    },
    {
      "id": "cmwut82swire",
      "titulo": "DESARROLLO HUMANO Y EDUCACIÓN",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4118",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "PRESENCIAL",
      "imagen": "media/curso-educ-4118.webp",
      "descripcion": [
        "Las últimas dos décadas de investigación en varias disciplinas han cambiado nuestra comprensión del desarrollo humano. Hoy las evidencias indican que los diferentes dominios del desarrollo (social, emocional, cognitivo) están entrelazados: la expresión de nuestra estructura genética y una parte significativa del desarrollo de nuestro cerebro dependen de nuestras experiencias en el mundo y de las relaciones que establecemos a lo largo de la vida. También sabemos que el aprendizaje puede promoverse efectivamente en ambientes enriquecidos y estimulantes en los que priman las relaciones de cuidado con apoyo emocional y social. Uno de los retos que hoy tenemos es incorporar ese conocimiento a las prácticas, programas y políticas educativas para asegurar que todos los niños y jóvenes puedan desarrollar plenamente su potencial. Tanto los psicólogos como los profesores son fundamentales en la creación de ambientes educativos en los que se use e incorpore lo que indica la evidencia para asegurar el desarrollo de todos los niños y jóvenes. Por esta razón, en este curso los estudiantes de educación conocerán y comprenderán los principales resultados de la investigación en desarrollo humano para que puedan incorporarlos a su práctica docente y construir ambientes de aprendizaje efectivos. De la misma manera, los estudiantes de otras disciplinas podrán aproximarse a los retos pedagógicos que les plantea el desarrollo y aportar a la calidad de los procesos de enseñanza y aprendizaje. Antes que aprender una secuencia de logros en el desarrollo, el curso está diseñado para pensar el desarrollo y su relación con el aprendizaje y la práctica docente. Este es un curso interdisciplinario, en el que la convergencia de dos de las disciplinas centrales a las ciencias del desarrollo humano aporta a la formación de los estudiantes."
      ],
      "concentraciones": [
        "Desarrollo y Educación Inicial",
        "Innovación Curricular y Pedagógica"
      ],
      "temas": [
        "Aprendizaje y desarrollo",
        "Educación inicial"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "86599",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p11",
            "p6"
          ]
        }
      ]
    },
    {
      "id": "cmwut82swgoy",
      "titulo": "EDUCACIÓN PROPIA, INTERCULTURAL Y ANTIRRACISTA",
      "categoria": "posgrado",
      "tipo": "MS",
      "track": "profundizacion",
      "codigo": "EDUC-4126",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/curso-educ-4126.webp",
      "descripcion": [
        "Este curso explora críticamente las relaciones entre educación, cultura, poder y justicia social en contextos diversos. A partir de los aportes de los pueblos indígenas, afrodescendientes y otras comunidades históricamente marginadas, analiza las bases conceptuales y políticas de la educación propia, la interculturalidad y las pedagogías antirracistas. Los estudiantes examinarán cómo los sistemas educativos pueden reproducir o transformar desigualdades, y desarrollarán propuestas pedagógicas, curriculares e investigativas orientadas al reconocimiento de la diversidad, el diálogo de saberes, la equidad y la construcción de sociedades más democráticas e inclusivas en Colombia y América Latina."
      ],
      "observaciones": "Curso exclusivo para estudiantes del Convenio Chocó (Maestría en Educación – Profundización).",
      "concentraciones": [
        "Innovación Curricular y Pedagógica"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87597",
          "horario": [
            {
              "dia": "LUNES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p7"
          ],
          "nota": "Solo Convenio Chocó"
        }
      ]
    },
    {
      "id": "cmwut82sxxgd",
      "titulo": "BIENESTAR Y APRENDIZAJE SOCIOEMOCIONAL",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4127",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/curso-educ-4127.webp",
      "descripcion": [
        "Este curso aborda el bienestar como una condición que se construye en la relación entre personas, prácticas y condiciones institucionales. El curso parte de una pregunta central: ¿qué hace posible que estudiantes, docentes, líderes y comunidades florezcan y aprendan juntos? A partir del modelo de demandas y recursos laborales, el curso analiza cómo las demandas del trabajo educativo interactúan con los recursos personales de cada docente y con los recursos institucionales disponibles. Desde allí, se examina el bienestar en cuatro niveles: el de los estudiantes, el de los docentes, el de los líderes y el del colectivo.",
        "El curso combina marco conceptual, evidencia empírica sobre programas de aprendizaje socioemocional y prácticas de cuidado de sí mismo y de otros. Las prácticas individuales de autocuidado se abordan siempre junto con las condiciones institucionales que las sostienen. Al final, cada participante podrá diseñar una propuesta de plan de acción o de intervención, basada en evidencia, para promover su propio bienestar y el de su comunidad educativa."
      ],
      "concentraciones": [
        "Bienestar, Convivencia y Justicia Social"
      ],
      "temas": [
        "Bienestar y socioemocional"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87598",
          "horario": [
            {
              "dia": "MARTES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": [
            "p15"
          ]
        }
      ]
    },
    {
      "id": "cmwut82sx2xs",
      "titulo": "EDUCACIÓN EN EMERGENCIAS",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4128",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "VIRTUAL",
      "imagen": "media/curso-educ-4128.webp",
      "descripcion": [
        "La educación es un derecho humano fundamental que debe garantizarse en todas las circunstancias, sobre todo, en situaciones de crisis y emergencias. Sin embargo, los conflictos armados, los desastres socio naturales, la crisis climática y los desplazamientos forzados interrumpen cada año la escolaridad de millones de niños, niñas y jóvenes en el mundo. Muchas de estas emergencias se prolongan durante años. En estos contextos, la escuela puede ser un espacio de protección y cuidado, pero también puede reproducir exclusiones y riesgos.",
        "Desde una perspectiva comparada y sistémica, este curso ofrece una mirada introductoria al campo de la educación en emergencias. Pone en diálogo textos, marcos normativos y debates clave con experiencias del contexto colombiano y latinoamericano, en particular las de los territorios rurales y étnicos. Guiaremos nuestras reflexiones a partir de las preguntas: ¿Cómo pueden los sistemas educativos prepararse, responder y recuperarse sin perder de vista la calidad, la pertinencia y la protección? Y, ¿cuáles son los alcances y los límites de la respuesta humanitaria frente a las agendas de desarrollo, paz y justicia social?",
        "Para esto, tomaremos una definición amplia del sistema educativo. Esta definición vincula lo que ocurre en el aula y en la comunidad escolar con las decisiones de las autoridades educativas, la cooperación internacional, el sistema humanitario, la sociedad civil y las autoridades étnicas y comunitarias."
      ],
      "concentraciones": [
        "Innovación Curricular y Pedagógica",
        "Liderazgo y Política Educativa"
      ],
      "temas": [
        "Política y liderazgo",
        "Ciudadanía y democracia"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87599",
          "horario": [
            {
              "dia": "SÁBADO",
              "inicio": "7:00 AM",
              "fin": "9:50 AM"
            }
          ],
          "profesores": [
            "p25"
          ]
        }
      ]
    },
    {
      "id": "cmwut82sx1nx",
      "titulo": "MENTALIDAD DE CRECIMIENTO PARA LÍDERES",
      "categoria": "posgrado",
      "tipo": "MS",
      "codigo": "EDUC-4129",
      "creditos": 4,
      "semanas": 16,
      "modalidad": "HÍBRIDA",
      "imagen": "media/curso-educ-4129.webp",
      "descripcion": [
        "Todas las personas somos líderes. Liderar no depende de un cargo ni de un contexto específico, es una habilidad que se desarrolla y se fortalece con la práctica, ya sea en un aula, en una institución, en una organización, en un equipo o en la vida cotidiana. Esta materia parte de esa premisa y de una idea sencilla: la mentalidad de quien lidera se contagia. Lo que creemos sobre el talento, el esfuerzo y el error se nota en cómo damos retroalimentación, cómo reaccionamos cuando algo sale mal y qué conversaciones nos permitimos tener. Por eso invitamos a las y los estudiantes de la maestría a examinar su propia mentalidad con rigor y honestidad, y a comprender cómo influye en las personas y comunidades con las que trabajan. A lo largo del curso estudiaremos la mentalidad fija y la mentalidad de crecimiento, la seguridad psicológica como condición para que los equipos aprendan, la confianza como base del liderazgo, la empatía como una habilidad que se entrena, el error y la lucha productiva como motores de aprendizaje, la retroalimentación que impulsa el crecimiento, las conversaciones que abren o cierran posibilidades y el liderazgo frente a los cambios y los retos que se presentan. La materia combina lecturas y marcos teóricos con actividades vivenciales, análisis de casos y espacios de reflexión, y se articula con trabajos aplicados a contextos reales, en los que cada estudiante diagnostica, diseña e implementa estrategias en su propia institución, organización o equipo. Al finalizar, cada participante cuenta con herramientas concretas y un plan de acción fundamentado para liderar desde la mentalidad de crecimiento, sin importar el contexto en el que se mueva."
      ],
      "concentraciones": [
        "Bienestar, Convivencia y Justicia Social",
        "Liderazgo y Política Educativa"
      ],
      "temas": [
        "Bienestar y socioemocional",
        "Política y liderazgo"
      ],
      "obligatoriaEn": [],
      "electivaEn": [],
      "secciones": [
        {
          "nrc": "87600",
          "horario": [
            {
              "dia": "JUEVES",
              "inicio": "5:00 PM",
              "fin": "7:50 PM"
            }
          ],
          "profesores": []
        }
      ]
    }
  ],
  "profesores": [
    {
      "id": "p26",
      "nombre": "María José Bermeo",
      "cargo": "Profesora de cátedra",
      "bio": []
    },
    {
      "id": "p25",
      "nombre": "Gloria Naranjo",
      "cargo": "Profesora de cátedra",
      "bio": []
    },
    {
      "id": "p20",
      "nombre": "Tatiana Moreno Ángel",
      "cargo": "Profesora cátedra",
      "bio": []
    },
    {
      "id": "p18",
      "nombre": "Isabel Tejada",
      "cargo": "Profesora Asociada",
      "imagen": "media/prof-p18-final.webp",
      "areas": [
        "Inteligencia artificial",
        "Bienestar y socioemocional",
        "Diversidad e interculturalidad"
      ],
      "linkedin": "https://co.linkedin.com/in/isabeltejadasanchez",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/isabel-tejada",
      "bio": [
        "Áreas de interés investigativo: Adquisición de lenguas (segundas, adicionales) en contextos educativos. Interculturalidad y educación. Mentalidad de crecimiento (Growth Mindset). Currículo bilingüe y multilingüe. Pedagogía y didáctica de las lenguas. Análisis del discurso. Investigación acción y formación docente. Política Lingüística."
      ]
    },
    {
      "id": "p17",
      "nombre": "Jorge Andrés Mejía Delgadillo",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-17.webp",
      "areas": [
        "Ciudadanía y democracia",
        "Currículo y pedagogía"
      ],
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/andres-mejia",
      "bio": [
        "Líneas de investigación: Filosofía de la educación, ciudadanía, pedagogías críticas, formación ciudadana y ética, pensamiento crítico en educación."
      ]
    },
    {
      "id": "p16",
      "nombre": "Hans Walter Cabra Hernández",
      "cargo": "Profesor Asistente",
      "imagen": "media/prof-p16-taller.webp",
      "areas": [
        "Política y liderazgo",
        "Investigación educativa"
      ],
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/hans-cabra",
      "bio": [
        "Obtuvo su doctorado en Liderazgo Educativo y Estudios de Política con una beca Fulbright en la Universidad de Vermont (UVM), además es magíster en Gobierno de la Universidad de los Andes, y politólogo y egresado del programa de Francés de Middlebury College (Vermont), de donde se graduó con honores cum laude.",
        "Inspirado por el análisis de la pobreza y la desigualdad social, ha enfocado su investigación en cómo el acceso a bienes básicos —como una lavadora, un computador o internet— puede mejorar el rendimiento académico y la calidad de vida de niñas, niños y jóvenes en Colombia."
      ]
    },
    {
      "id": "p15",
      "nombre": "Ana María Velásquez Niño",
      "cargo": "Profesora Titular",
      "imagen": "media/prof-p15-final.webp",
      "areas": [
        "Bienestar y socioemocional",
        "Ciudadanía y democracia",
        "Práctica docente"
      ],
      "linkedin": "https://co.linkedin.com/in/ana-velasquez-phd",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/ana-maria-velasquez",
      "bio": [
        "Ana María es profesora titular y directora del grupo de investigación Educación, desarrollo y convivencia. Sus áreas de interés en investigación se enfocan en comprender cómo se desarrollan competencias sociales, emocionales y ciudadanas en diferentes contextos educativos. En particular, ha trabajado en el diseño, implementación y evaluación de programas de aprendizaje socioemocional y en formación inicial de docentes. Su investigación más reciente incluye estudios cuantitativos que examinan las relaciones entre el clima de aula, el desarrollo social y emocional, y el bienestar docente."
      ]
    },
    {
      "id": "p14",
      "nombre": "Paula Bibiana García Cardona",
      "cargo": "Profesora Asociada",
      "imagen": "media/prof-p14-taller.webp",
      "areas": [
        "Aprendizaje y desarrollo",
        "Diversidad e interculturalidad"
      ],
      "linkedin": "https://co.linkedin.com/in/paulabgarciacardona",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/paula-garcia",
      "bio": [
        "Áreas de interés: Neurocognición, Neurociencias y Educación, Bilingüismo, Percepción del habla en condiciones acústicas adversas, Electroencefalografía – potenciales relacionados a eventos cognitivos."
      ]
    },
    {
      "id": "p13",
      "nombre": "Nataly Obando Rozo",
      "cargo": "Profesora Asistente",
      "imagen": "media/prof-p13-taller.webp",
      "areas": [
        "Bienestar y socioemocional",
        "Aprendizaje y desarrollo"
      ],
      "linkedin": "https://co.linkedin.com/in/nataly-obando-r",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/nataly-obando",
      "bio": [
        "Nataly Obando Rozo es economista, Máster en Economía, Máster en Educación y PhD en Psicología Educativa. Se graduó como economista de la Universidad Nacional, obtuvo su primer máster en Economía en la Universidad del Rosario, un segundo máster en Educación en la Universidad de La Rioja, y completó su doctorado, con una beca Fulbright, en Psicología Educativa en la Universidad de Illinois en Chicago.",
        "En sus inicios como economista estudió temas del mercado y pobreza; en los últimos años ha enfocado su trabajo en educación durante la adolescencia, desarrollo socioemocional y movilidad social."
      ]
    },
    {
      "id": "p12",
      "nombre": "José Darío Herrera González",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-p12-taller.webp",
      "areas": [
        "Currículo y pedagogía",
        "Investigación educativa"
      ],
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/jose-dario-herrera",
      "bio": [
        "Doctor en Filosofía de la Universidad Nacional de Colombia. Ha sido autor, entre otros, de Comanche, comandante del Cartucho (Premio Nacional de Historias de Vida); La comprensión de lo social; Pensar la educación, hacer investigación, y de más de una treintena de artículos en el campo de la educación y las ciencias sociales. Sus áreas de investigación son la hermenéutica, la pedagogía y las ciencias sociales."
      ]
    },
    {
      "id": "p11",
      "nombre": "Carolina Maldonado Carreño",
      "cargo": "Profesora Titular",
      "imagen": "media/prof-p11-taller.webp",
      "areas": [
        "Educación inicial",
        "Evaluación educativa",
        "Aprendizaje y desarrollo"
      ],
      "linkedin": "https://co.linkedin.com/in/carolina-maldonado-carre%C3%B1o-370856379",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/carolina-maldonado",
      "bio": [
        "Profesora Titular y codirectora del grupo de investigación Educación para la primera infancia. Es Psicóloga de la Universidad de los Andes, obtuvo su doctorado en la Escuela de Educación de la Universidad de Pittsburgh (EE.UU.) y tiene una Maestría en Psicología y Educación y una especialización en Estudios Latinoamericanos de la misma institución.",
        "Su área de experticia está en la Educación Inicial. Tiene una larga experiencia documentando la calidad de las interacciones y es reconocida por su liderazgo en los procesos de evaluación y medición de la calidad de la educación inicial y el desarrollo infantil en Colombia y América Latina. Dirigió la medición nacional de la calidad de la educación inicial de Colombia y ha codirigido las evaluaciones de los programas de desarrollo profesional de aeioTU.",
        "A través de sus publicaciones y de proyectos financiados por entidades externas a la Universidad, ha contribuido al mejoramiento de la educación inicial en el país y al debate sobre la medición de la calidad de la educación inicial en la región. En la Universidad de los Andes se ha desempeñado como Vicedecana de la Facultad de Educación, Directora Académica de la Facultad de Ciencias Sociales y Directora de posgrados de Psicología."
      ]
    },
    {
      "id": "p10",
      "nombre": "Gary Alberto Cifuentes Álvarez",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-p10-taller.webp",
      "areas": [
        "Innovación educativa",
        "Evaluación educativa",
        "Política y liderazgo"
      ],
      "linkedin": "https://co.linkedin.com/in/garycifuentes",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/gary-cifuentes",
      "bio": [
        "Profesor asociado e investigador de la Facultad de Educación (Universidad de los Andes, Colombia) en la que ha trabajado por más de veinte (20) años. Es Doctor en Human Centered Communication and Informatics de la Universidad de Aalborg (Dinamarca).",
        "Dentro de sus libros más recientes se encuentran Lineamientos para investigar y evaluar innovaciones educativas (2018); Características individuales e institucionales que promueven la investigación y la innovación educativa en el Distrito Capital (2020); y Transformaciones que perduran: Orientaciones para garantizar la sostenibilidad de una innovación educativa (2024).",
        "Sus intereses académicos y de docencia giran alrededor de la innovación educativa y su liderazgo, la evaluación de los aprendizajes y la dimensión política de la innovación educativa. Fundamentado desde enfoques cualitativos y mixtos, especialmente desde enfoques como el policy enactment, los casos de estudios y la teoría de actor-red, su agenda examina la interconexión entre tecnologías, políticas y educación desde una perspectiva crítica."
      ]
    },
    {
      "id": "p9",
      "nombre": "Mariana Tafur",
      "cargo": "Profesora Asociada",
      "imagen": "media/prof-p9-taller.webp",
      "areas": [
        "Matemáticas y STEM",
        "Evaluación educativa",
        "Investigación educativa"
      ],
      "linkedin": "https://co.linkedin.com/in/mariana-tafur-824aa61a",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/mariana-tafur",
      "bio": [
        "Doctora en Educación en Ingeniería de la Universidad de Purdue, Indiana-USA; Magíster en Educación e Ingeniera Electrónica de la Universidad de los Andes, Bogotá-Colombia. Becaria Fulbright en 2010.",
        "Con más de 20 años de experiencia en educación en ciencia, tecnología, ingeniería y matemáticas (educación STEM) he participado en grupos de educación e investigación nacionales como Pequeños Científicos, Lidie, y Educación y evaluación en las disciplinas; así como en grupos internacionales como Inspire y Freeform Classroom.",
        "Mis intereses de investigación son: aproximación a retos tecnológicos en la cotidianidad, aprendizaje basado en colaboración, integración STEM desde primera infancia hasta la educación para toda la vida, desarrollo de habilidades de ingeniería, evaluación del aprendizaje y metodologías de investigación mixta, análisis de contenidos y fenomenografía."
      ]
    },
    {
      "id": "p8",
      "nombre": "Pedro Gómez",
      "cargo": "Profesor Visitante",
      "imagen": "media/prof-8.webp",
      "areas": [
        "Matemáticas y STEM",
        "Práctica docente"
      ],
      "linkedin": "https://co.linkedin.com/in/pedro-g%C3%B3mez-3560b9448",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/pedro-gomez",
      "bio": [
        "Pedro Gómez es licenciado en Matemáticas e Ingeniero Industrial de la Universidad de los Andes; obtuvo un Master of Arts en Economía en The University of Kent at Canterbury, un Master of Science en Lógica y Método Científico en The London School of Economics, y un Diplome d'Etudes Approfondies en Sociología en la Universidad París III. Es doctor en Matemáticas (especialidad Didáctica de la Matemática) de la Universidad de Granada, España.",
        "Fue editor de la revista PNA durante 10 años. Actualmente es profesor de la Universidad de los Andes, director de \"una empresa docente\", director del proyecto Funes y director de la maestría en Educación Matemática. Pedro Gómez es autor de varios libros de texto de matemáticas y de didáctica de la matemática. Su trabajo gira alrededor de la formación de profesores de matemáticas."
      ]
    },
    {
      "id": "p7",
      "nombre": "Nancy Palacios Mena",
      "cargo": "Profesora Asociada",
      "imagen": "media/prof-p7-taller.webp",
      "areas": [
        "Currículo y pedagogía",
        "Práctica docente",
        "Diversidad e interculturalidad"
      ],
      "linkedin": "https://co.linkedin.com/in/nancy-palacios-mena-ph-d-a1204839a",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/nancy-palacios",
      "bio": [
        "Nancy Palacios Mena hace parte del grupo de investigación de Políticas Educativas y Vida Escolar. Sus áreas de interés son: La enseñanza y el aprendizaje de las ciencias sociales en primaria y secundaria, el desarrollo de competencias en la educación básica, la relación entre prácticas pedagógicas y aprendizaje, las prácticas pedagógicas etnoeducativas, y la formación de maestros. Actualmente es la directora de Licenciaturas."
      ]
    },
    {
      "id": "p6",
      "nombre": "Eduardo Escallón Largacha",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-p6-taller.webp",
      "areas": [
        "Currículo y pedagogía",
        "Educación inicial",
        "Ciudadanía y democracia"
      ],
      "linkedin": "https://co.linkedin.com/in/eduardo-escall%C3%B3n-554b063aa",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/eduardo-escallon",
      "bio": [
        "Eduardo Escallón es Profesor Asociado y codirector del grupo de investigación Educación para la primera infancia. Historiador y doctor en Literaturas y Lenguas Romances. Fundó y dirigió el Centro de Español de la Universidad de los Andes, dirigió el Centro de Investigación y Formación en Educación – CIFE – y lideró la creación de la Facultad de Educación.",
        "Como primer Decano dirigió la creación y puesta en marcha de las nueve Licenciaturas que ofrece la Facultad, de la Escuela de Posgrados, y del Centro de Evaluación y se enfocó en dignificar la profesión docente en Colombia. Es autor de varios artículos académicos relacionados con currículo y pedagogía y como escritor ha publicado varias obras.",
        "Tiene una amplia experiencia en la implementación de proyectos participativos para promover la educación ciudadana en entornos rurales y urbanos. Ha sido coinvestigador en las evaluaciones de los programas de desarrollo profesional de aeioTU y lideró el componente pedagógico de la Medición nacional de la calidad de la educación inicial en Colombia. Recientemente lideró el diseño e implementación del proceso de formación Evaluar para Avanzar que benefició a 2,400 docentes de educación inicial en Colombia."
      ]
    },
    {
      "id": "p5",
      "nombre": "Jorge Grant Baxter",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-p5-taller.webp",
      "areas": [
        "Política y liderazgo",
        "Ciudadanía y democracia"
      ],
      "linkedin": "https://co.linkedin.com/in/jorge-baxter-65127717",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/jorge-baxter",
      "bio": [
        "Áreas de interés: Educación, Análisis de políticas públicas en educación, Gobernabilidad y reformas educativas, Participación social en educación, Cooperación internacional en educación, Educación y desarrollo, Educación y democracia, Comunicación y salud, Cine y educación."
      ]
    },
    {
      "id": "p4",
      "nombre": "Julián Patricio Mariño Von Hildebrand",
      "cargo": "Profesor Asociado",
      "bio": [
        "Matemático con maestría en este mismo campo de la Universidad de los Andes; candidato a doctor en el Instituto de Lógica y Fundamentos de la Matemática de la Universidad Albert Ludwig de Friburgo, Alemania, con posdoctorado en el Instituto Tecnológico Israelí, Technion, de Haifa. Desde 2015 ocupa el cargo de director del Centro de Evaluación y Medición. Tiene más de veinticinco años de experiencia como consultor en temas de evaluación de programas y políticas de gobierno y es especialista en evaluación educativa. Fue director de Evaluación en el Instituto Colombiano para la Evaluación de la Educación (Icfes) entre 2007 y 2015."
      ]
    },
    {
      "id": "p3",
      "nombre": "Nicolás Juan Camilo Aguilar Forero",
      "cargo": "Profesor Asociado",
      "bio": []
    },
    {
      "id": "p2",
      "nombre": "Andrea Del Pilar Solano Vargas",
      "cargo": "Profesora cátedra",
      "bio": []
    },
    {
      "id": "pmwut82suzys",
      "nombre": "Irma Alicia Flores Hinojos",
      "cargo": "Profesora Asociada",
      "imagen": "media/prof-pmwut82suzys-taller.webp",
      "areas": [
        "Práctica docente",
        "Investigación educativa",
        "Diversidad e interculturalidad"
      ],
      "linkedin": "https://co.linkedin.com/in/irma-alicia-flores-hinojos-25a9a348",
      "perfil": "https://educacion.uniandes.edu.co/es/comunidad/profes/irma-flores",
      "bio": []
    },
    {
      "id": "pmwut82svp48",
      "nombre": "Álvaro Andrés Pinzón Ricaurte",
      "cargo": "Profesor Asociado",
      "imagen": "media/prof-pmwut82svp48-taller.webp",
      "bio": []
    },
    {
      "id": "pmwut82sxdtl",
      "nombre": "Luz Adriana Osorio Gómez",
      "cargo": "Profesora",
      "imagen": "media/prof-osorio.webp",
      "linkedin": "https://co.linkedin.com/in/luz-adriana-osorio-g%C3%B3mez-18710228",
      "bio": []
    }
  ],
  "periodo": "2027-1",
  "periodoCodigo": "202710"
};
