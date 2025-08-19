import React from 'react'

function Button({ btn_text, btn_click }) {
  return (
    <button type="button" onClick={btn_click} className="Button">
      {btn_text}
    </button>
  )
}

export default Button