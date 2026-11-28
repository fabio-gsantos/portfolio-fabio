import { projectsList } from '../../data/projects'

export const Projects = () => {
  return (
    <section className='container mx-auto px-4 py-12 max-w-full'>
      <h1 className='text-3xl mb-6'>Projetos</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        {projectsList.map((project) => (
          <div
            key={project.id}
            className='flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-shadow hover:shadow-md'
          >
            {/* Container da Imagem */}
            <div>
              <div className='w-full overflow-hidden border-b border-gray-100'>
                <img
                  src={project.image}
                  alt={`Preview do projeto ${project.title}`}
                  className='w-full h-auto object-cover object-top transition-transform duration-300 hover:scale-105'
                />
              </div>
            </div>

            {/* Conteúdo de Texto e Tags */}
            <div className='p-6 flex flex-col flex-1'>
              {/* Título + Ano */}
              <div className='flex items-center justify-between gap-4 mb-3'>
                <h3 className='text-xl font-semibold text-gray-900'>
                  {project.title}
                </h3>
                <span className='text-sm text-gray-400 font-medium'>
                  {project.year}
                </span>
              </div>

              {/* Descrição */}
              <p className='text-gray-500 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl'>
                {project.description}
              </p>

              {/* Tags das Tecnologias */}
              <div className='flex flex-wrap items-center gap-2'>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='px-3 py-1 text-xs font-medium uppercase tracking-wider text-gray-600 bg-gray-100 rounded-md'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}