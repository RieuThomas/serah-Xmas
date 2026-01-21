import { useState } from "react"

interface ModalProp { 
        cat:string,
        serah: string
}

function Modal({item}:{item:ModalProp}) {
    const [modalIsOpen, setModalIsOpen] = useState(false)

    return (
        <>
            <img src={item.cat} alt="chat" onClick={() => setModalIsOpen(true)} className="cat"/>
            {modalIsOpen &&
                <article className="overlay-container" onClick={() => setModalIsOpen(false)} >
                    <div className="overlay" >
                        <img src={item.serah} alt="serah"  className="serah"/>
                    </div>
                </article>
            }
        </>
    )
}

export default Modal