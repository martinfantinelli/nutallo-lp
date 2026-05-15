import WppIcon from './WppIcon'

const WPP = 'https://wa.me/5551985244020'

export default function WhatsAppFloat() {
  return (
    <div id="wpp">
      <a href={WPP} target="_blank" rel="noreferrer" className="wpp-btn" aria-label="WhatsApp">
        <WppIcon size={26} />
      </a>
    </div>
  )
}
