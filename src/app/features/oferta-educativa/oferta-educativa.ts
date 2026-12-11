import { Component } from '@angular/core';

@Component({
  selector: 'app-oferta-educativa',
  standalone: true,
  imports: [],
  templateUrl: './oferta-educativa.html',
  styleUrl: './oferta-educativa.scss',
})
export class OfertaEducativaComponent {
  carreras = [
    {
      nombre: 'Ing. Bioquímico',
      descripcion:
        'Diseña, desarrolla y optimiza procesos, productos y servicios que aprovechan de forma racional los recursos bióticos. Su formación integra ingeniería de procesos, sustentabilidad, bioingeniería y el sector alimentario.',
      archivo: 'plan_Ing_Bioquimico.pdf',
    },
    {
      nombre: 'Ing. en Computación Inteligente',
      descripcion:
        'Forma profesionales con bases sólidas en ciencias de la computación, inteligencia artificial, ciencia de datos e industria del software. Crea soluciones computacionales innovadoras para problemas complejos y se adapta a tecnologías emergentes.',
      archivo: 'plan_Ing_Computacion_Inteligente.pdf',
    },
    {
      nombre: 'Ing. en Electrónica',
      descripcion:
        'Forma ingenieros en semiconductores y circuitos integrados, sistemas embebidos, automatización y control. Desarrolla soluciones tecnológicas para la industria con un enfoque ético, innovador y responsable.',
      archivo: 'plan_Ing_Electronica.pdf',
    },
    {
      nombre: 'Ing. en Sistemas Computacionales',
      descripcion:
        'Diseña, desarrolla, implementa y evalúa sistemas de software, redes de computadoras, hardware, ingeniería de datos y aseguramiento de sistemas para organizaciones públicas y privadas.',
      archivo: 'plan_Ing_Sistemas_Computacionales.pdf',
    },
    {
      nombre: 'Ing. Industrial Estadístico',
      descripcion:
        'Integra ingeniería industrial, estadística, cómputo estadístico y manufactura de última generación. Forma profesionales capaces de optimizar procesos, administrar información y emprender negocios con responsabilidad social.',
      archivo: 'plan_Ing_Industrial_Estadistico.pdf',
    },
    {
      nombre: 'Lic. en Biología',
      descripcion:
        'Estudia la biodiversidad, la evolución, la ecología y los recursos naturales desde una perspectiva científica y sostenible. Forma biólogos capaces de generar conocimiento y atender necesidades ambientales y de investigación.',
      archivo: 'plan_Lic_Biologia.pdf',
    },
    {
      nombre: 'Lic. en Biotecnología',
      descripcion:
        'Aplica herramientas biotecnológicas en las áreas vegetal, animal, médica, microbiana, alimentaria y ambiental. Busca resolver problemas y generar bienes y servicios con un enfoque ético, emprendedor y socialmente responsable.',
      archivo: 'plan_Lic_Biotecnologia.pdf',
    },
    {
      nombre: 'Lic. en Desarrollo de Videojuegos y Entornos Virtuales',
      descripcion:
        'Forma profesionales en el diseño, desarrollo y mantenimiento de videojuegos y aplicaciones inmersivas. Integra realidad extendida, inteligencia artificial y tecnologías emergentes para la industria del entretenimiento y otros sectores.',
      archivo: 'plan_Lic_Desarrollo_Videojuegos.pdf',
    },
    {
      nombre: 'Lic. en Informática y Tecnologías Computacionales',
      descripcion:
        'Forma licenciados capaces de analizar, diseñar e implementar soluciones basadas en tecnologías de información. Aborda programación, ingeniería de software, gestión de proyectos, tratamiento de la información y servicios digitales.',
      archivo: 'plan_Lic_Informatica.pdf',
    },
    {
      nombre: 'Lic. en Matemáticas Aplicadas',
      descripcion:
        'Diseña modelos cuantitativos para optimizar procesos y apoyar la toma de decisiones en ciencias, tecnología, sector productivo y servicios. También promueve la enseñanza y el aprendizaje de las matemáticas y la física.',
      archivo: 'plan_Lic_Matematicas_Aplicadas.pdf',
    },
    {
      nombre: 'Químico Farmacéutico Biólogo',
      descripcion:
        'Realiza análisis químico-biológicos y participa en la prevención y solución de problemas clínicos, farmacéuticos, ambientales e industriales. Diseña, suministra y dispensa productos farmacéuticos para mejorar la salud de la población.',
      archivo: 'plan_Quimico_Farmaceutico.pdf',
    },
  ];
}
