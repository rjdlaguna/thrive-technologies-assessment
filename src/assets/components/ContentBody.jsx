import React, {useState} from 'react'
import { assessmentItems }  from '../data/elementContent'
import './ContentBody.css'
export default function BodyContent() {
const [openItem, setOpenItem] = useState(null)
const toggleVisibility = (id) => {
    setOpenItem(prevId => (prevId === id ? null : id));
}
    return(
        <>
            <div className="container-assessment">
                <h1 className='container-heading'>Assessment Questions</h1>
                <div className="assessment-items-1">
                    <ul>
                    {assessmentItems.map((assessment) => (
                        <li key={assessment.itemNo} className='list-item'>
                            
                            <div className='item-header'>
                                <span className="dropdown-symbol" onClick={() => toggleVisibility   (assessment.itemNo)}>
                                {openItem === assessment.itemNo ? '▼' : '►'}
                                </span>
                                <h2 className='topic'>{assessment.itemNo}<span>.</span> {assessment.itemTopic}</h2>
                                <p className={`item-content ${openItem === assessment.itemNo ? 'visible' : 'hidden'}`}>
                                <p>Question: </p>{assessment.itemQuestion}
                                <p>Answer: </p>{assessment.itemAnswer}
                                </p>
                            </div>
                        </li>
                    ))}
                    </ul>
                </div>
            </div>
        </>
    )
}