import './Features.css'
import { MdAutorenew } from 'react-icons/md';
import { MdOutlineStoreMallDirectory } from 'react-icons/md';
import { MdOutlineShoppingBasket } from 'react-icons/md';
import { MdOutlineSettingsBackupRestore } from 'react-icons/md';
import { MdOutlineSentimentSatisfied } from 'react-icons/md';
import { MdPower } from 'react-icons/md';


export function card(heading, paragraph, icon) {
    return (
        <>
            <div className="card">
                <div className="icon">{icon}</div>
                <div className="heading">{heading}</div>
                <div className="paragraph">{paragraph}</div>
                <div className="learn-more">Learn More</div>
            </div>
        </>
    )
}
export default function Features() {
    return (
        <>
            <h1 style={{ textAlign: 'center' }}>Imagine Features</h1>
            <p style={{ textAlign: 'center' }}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga quos quaerat sapiente nam, id vero.</p>
            <div className="grid">
                {card("Marketing Consulting", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdAutorenew />)}
                {card("Market Analysis", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdOutlineStoreMallDirectory />)}
                {card("Easy Purchase", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdOutlineShoppingBasket />)}
                {card("Free Updates", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdOutlineSettingsBackupRestore />)}
                {card("100% Satisfied", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdOutlineSentimentSatisfied />)}
                {card("Easy Plugin", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.", <MdPower />)}
            </div>
        </>
    );
}
