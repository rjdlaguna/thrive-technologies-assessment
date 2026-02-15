import { navItem } from '../data/elementContent';
import './Navigation.css';

export default function Navigation(){
    return(
        <>
            <header>
                <nav className='nav-content'>
                    <p className='applicant-name'>Rene Laguna Jr.</p>
                    <ul>
                        {navItem.map((item) => (
                            <li key={item.id}><a href="">{item.title}</a></li>
                        ))}
                    </ul>
                </nav>
            </header>
        
        </>
    )
}