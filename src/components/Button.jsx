import './Button.css'

// Function component: riceve il testo da mostrare come prop
function Button({ text, onClick, type = 'button', variant = 'primary', disabled = false }) {
  return (
    <button type={type} className={`button button-${variant}`} onClick={onClick} disabled={disabled}>
      {text}
    </button>
  )
}

export default Button
