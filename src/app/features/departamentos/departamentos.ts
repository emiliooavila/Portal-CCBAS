import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-departamentos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './departamentos.html',
  styleUrl: './departamentos.scss'
})
export class DepartamentosComponent {
  
  departamentos: { nombre: string; descripcion: string; logo?: string }[] = [
    {
      nombre: 'Biología',
      descripcion: 'Departamento dedicado a la formación de profesionales de las ciencias biológicas y al estudio de la biodiversidad y su relación con el ambiente. Sus actividades de docencia, investigación y divulgación se apoyan en laboratorios, colecciones biológicas, el Jardín Botánico y la Estación Biológica Agua Zarca.'
    },
    {
      nombre: 'Ciencias de la Computación',
      descripcion: 'Departamento enfocado en la docencia e investigación de las ciencias de la computación, la inteligencia artificial, la ciencia de datos y la ingeniería de software. Contribuye a la formación de la Ingeniería en Computación Inteligente y al desarrollo tecnológico de la región.',
      logo: 'logo-computacion-inteligente.png'
    },
    {
      nombre: 'Estadística',
      descripcion: 'Departamento que apoya la docencia, investigación y difusión de la estadística en los programas de pregrado y posgrado de la UAA. Desde 2005 es responsable del programa educativo de Ingeniería Industrial Estadístico.'
    },
    {
      nombre: 'Fisiología y Farmacología',
      descripcion: 'Departamento de apoyo a la formación en ciencias naturales y biomédicas, especialmente en fisiología, farmacología y toxicología. Colabora en 13 programas de licenciatura y en los posgrados de Maestría en Toxicología y Doctorado en Ciencias Biológicas.'
    },
    {
      nombre: 'Ingeniería Bioquímica',
      descripcion: 'Departamento responsable de la Ingeniería Bioquímica, creada en 1980 para atender las necesidades de la industria alimentaria y vitivinícola de la región. Impulsa la docencia, investigación e innovación en procesos bioquímicos, biotecnología y tecnología de alimentos.',
      logo: 'logo-ingenieria-bioquimica.png'
    },
    {
      nombre: 'Matemáticas y Física',
      descripcion: 'Departamento dedicado a la enseñanza e investigación de las matemáticas y la física en pregrado y posgrado. Es responsable de la Licenciatura en Matemáticas Aplicadas y brinda apoyo a numerosos programas educativos de la Universidad.'
    },
    {
      nombre: 'Microbiología',
      descripcion: 'Departamento que imparte docencia e investigación en microbiología, parasitología, inmunología y micología. Apoya a programas de los centros de Ciencias Básicas, Ciencias de la Salud y Ciencias Agropecuarias, y ofrece servicios de análisis microbiológicos clínicos y sanitarios.'
    },
    {
      nombre: 'Morfología',
      descripcion: 'Departamento de apoyo a los programas educativos de la Universidad en el área de morfología, contribuyendo a la formación profesional e integral de los estudiantes. Sus actividades se centran en docencia, investigación y difusión dentro del modelo educativo institucional.'
    },
    {
      nombre: 'Química',
      descripcion: 'Uno de los departamentos más antiguos del Centro de Ciencias Básicas, con actividades de docencia, investigación y vinculación en química. Es responsable de los programas educativos de Químico Farmacéutico Biólogo y Licenciatura en Biotecnología.'
    },
    {
      nombre: 'Sistemas de Información',
      descripcion: 'Departamento dedicado a la formación en informática y sistemas de información, con un enfoque humanista, ético y de responsabilidad social. Es responsable de la Licenciatura en Informática y Tecnologías Computacionales y de la Maestría en Informática y Tecnologías Computacionales.'
    },
    {
      nombre: 'Sistemas Electrónicos',
      descripcion: 'Departamento orientado a la formación de profesionistas en las áreas electrónicas y computacionales. Es responsable de las carreras de Ingeniería en Sistemas Computacionales e Ingeniería en Electrónica, y contribuye a la investigación y vinculación tecnológica de la región.',
      logo: 'logo-ingenieria-electronica.png'
    }
  ];

}
