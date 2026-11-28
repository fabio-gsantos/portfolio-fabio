export const Header = () => {
    return (
        <section>
            <div className="flex justify-between items-center w-full border-b border-gray-200 p-4">
                <h1 className="font-display text-4xl ml-1.5">Fábio G.</h1>

                <nav>
                    <ul className="font-story text-md flex gap-6 justify-center items-center">
                        <li>Início</li>
                        <li>Sobre</li>
                        <li>Projetos</li>
                        <li>
                            <button className="cursor-pointer rounded-full text-white px-4.5 py-1.5 bg-black hover:bg-gray-800 transition-colors">Contato</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </section>
    )
}