import { useState, useRef, useEffect, useCallback } from 'react'
import confetti from 'canvas-confetti'
import './ValentineProposal.css'

const NO_BUTTON_MESSAGES = [
  'No',
  'Please',
  "Don't do that",
  'I love you',
  'Maybe?',
  'Are you sure?',
  'Think about it',
  'Pretty please?',
  "You know you want to say yes",
  'Nope',
  'Not today',
  'Try again',
  'Wrong button!',
  'Say yes instead 💕',
  'I beg you',
  'Please please please',
  "You're breaking my heart",
  'Yes is that way 👉',
  'Come on Maha',
  'Just click Yes',
]

const REASONS = [
  "Your smile lights up my world ✨",
  "You make every day better 🌟",
  "Your laugh is my favorite sound 🎵",
  "You're the most beautiful person inside and out 💖",
  "I love how you care about others 🌸",
  "You make me want to be a better person 💪",
  "Every moment with you is special 🌙",
  "You understand me like no one else 🤗",
  "Your kindness inspires me daily 💕",
  "I fall more in love with you every day 💘",
  "You're my best friend and my everything 💗",
  "Life is sweeter with you in it 🍬",
]

function ValentineProposal() {
  const [saidYes, setSaidYes] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState(null)
  const [noButtonMessage, setNoButtonMessage] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)
  const cardRef = useRef(null)
  const audioRef = useRef(null)
  const buttonsContainerRef = useRef(null)

  // Replace with your photo path - add maha.jpg to the public folder
  const mahaImageSrc = '/maha.jpg'

  const playMusic = useCallback(() => {
    if (!hasInteracted && audioRef.current) {
      setHasInteracted(true)
      audioRef.current.play().catch(() => {})
    }
  }, [hasInteracted])

  useEffect(() => {
    const handleInteraction = () => playMusic()
    window.addEventListener('click', handleInteraction, { once: true })
    window.addEventListener('touchstart', handleInteraction, { once: true })
    window.addEventListener('keydown', handleInteraction, { once: true })
    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
    }
  }, [playMusic])

  const moveNoButton = useCallback(() => {
    const padding = 80
    const maxX = window.innerWidth - padding
    const maxY = window.innerHeight - padding
    const x = Math.random() * (maxX - padding) + padding / 2
    const y = Math.random() * (maxY - padding) + padding / 2
    setNoButtonPosition({ top: `${y}px`, left: `${x}px` })
    setNoButtonMessage((prev) => (prev + 1) % NO_BUTTON_MESSAGES.length)
  }, [])

  const handleYesClick = () => {
    setSaidYes(true)
    
    const heartConfetti = () => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.6 },
        shape: 'star',
        colors: ['#ff69b4', '#ff1493', '#87ceeb', '#ffb6c1', '#e6e6fa'],
      })
    }

    heartConfetti()
    setTimeout(heartConfetti, 150)
    setTimeout(heartConfetti, 300)
    setTimeout(heartConfetti, 450)
    setTimeout(() => {
      confetti({
        particleCount: 150,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        shape: 'star',
        colors: ['#ff69b4', '#ff1493', '#87ceeb'],
      })
      confetti({
        particleCount: 150,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        shape: 'star',
        colors: ['#ff69b4', '#ff1493', '#87ceeb'],
      })
    }, 200)
  }

  if (saidYes) {
    return (
      <>
        <div className="valentine-container success" onClick={playMusic}>
          <div className="floating-hearts">
            {[...Array(25)].map((_, i) => (
              <div key={i} className="float-heart" style={{ '--i': i, '--delay': Math.random() * 5 }}>❤️</div>
            ))}
          </div>
          <div className="card success-card">
            <div className="success-heart">❤️</div>
            <h1 className="success-title">I knew it, Maha!</h1>
            <p className="success-message">Love you forever! 💕</p>
            <div className="reasons-container">
              <h3>Reasons why I love you...</h3>
              <div className="reasons-scroll">
                {REASONS.map((reason, i) => (
                  <p key={i} className="reason-item">{reason}</p>
                ))}
                {REASONS.map((reason, i) => (
                  <p key={`dup-${i}`} className="reason-item">{reason}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <audio
          ref={audioRef}
          loop
          src="https://assets.mixkit.co/music/preview/mixkit-sweet-romantic-ballad-193.mp3"
        />
      </>
    )
  }

  return (
    <>
      <div className="valentine-container" onClick={playMusic}>
        <div className="floating-hearts">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="float-heart" style={{ '--i': i, '--delay': Math.random() * 5 }}>💙</div>
          ))}
        </div>

        <div className="card" ref={cardRef}>
          <div className="card-content">
            <div className="heart-gif">
              <img 
                src="https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif" 
                alt="Heart"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling?.classList.add('show')
                }}
              />
              <span className="heart-emoji-fallback">💕</span>
            </div>
            
            <div className="image-box">
              <img 
                src={mahaImageSrc} 
                alt="Maha"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.querySelector('.image-placeholder')?.classList.add('show')
                }}
              />
              <div className="image-placeholder">
                <span>💕</span>
                <p>Maha</p>
              </div>
            </div>

            <h1 className="question">Maha, will you be my Valentine?</h1>

            <div className="buttons-wrapper" ref={buttonsContainerRef}>
              <button className="btn btn-yes" onClick={handleYesClick}>
                Yes!
              </button>
              <button
                className="btn btn-no"
                style={
                  noButtonPosition
                    ? {
                        position: 'fixed',
                        top: noButtonPosition.top,
                        left: noButtonPosition.left,
                        transform: 'translate(-50%, -50%)',
                      }
                    : {}
                }
                onMouseEnter={moveNoButton}
                onMouseOver={moveNoButton}
                onTouchStart={(e) => {
                  e.preventDefault()
                  moveNoButton()
                }}
                onClick={(e) => {
                  e.preventDefault()
                  moveNoButton()
                }}
              >
                {NO_BUTTON_MESSAGES[noButtonMessage]}
              </button>
            </div>
          </div>
        </div>
      </div>
      <audio
        ref={audioRef}
        loop
        src="https://assets.mixkit.co/music/preview/mixkit-sweet-romantic-ballad-193.mp3"
      />
    </>
  )
}

export default ValentineProposal
