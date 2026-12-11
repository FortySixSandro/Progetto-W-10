import { Component } from 'react'

// Class component: riceve l'immagine e la sua descrizione come props
class Image extends Component {
  render() {
    const { src, description, size = 'medium' } = this.props
    return (
      <img
        className={`weather-image weather-image-${size}`}
        src={src}
        alt={description}
        title={description}
      />
    )
  }
}

export default Image
