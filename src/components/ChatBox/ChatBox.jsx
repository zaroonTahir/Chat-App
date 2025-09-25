import React from 'react'
import './ChatBox.css'
import assets from '../../assets/assets'

const ChatBox = () => {
  return (
    <div className='chat-box'>
      {/* Header */}
      <div className="chat-user">
        <img src={assets.profile_img} alt="" />
        <p>
          Richard Sanford 
          <img className='dot' src={assets.green_dot} alt="" />
        </p>
        <img src={assets.help_icon} className='help' alt="" />
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {/* Received */}
        <div className="message-row received">
          <img src={assets.profile_img} alt="user" className="avatar" />
          <div>
            <div className="message">Hey Richard 👋</div>
            <span className="time">2:30 PM</span>
          </div>
        </div>

        {/* Sent */}
        <div className="message-row sent">
          <div>
            <div className="message">Hello! How are you?</div>
            <span className="time">2:31 PM</span>
          </div>
          <img src={assets.profile_img} alt="me" className="avatar" />
        </div>
      </div>

      {/* Input */}
      <div className="chat-input">
        <input type="text" placeholder='Send a message' />
        <input type="file" id='image' accept='image/png,image/jpeg' hidden />
        <label htmlFor='image'>
          <img src={assets.gallery_icon} alt="upload" />
        </label>
        <img src={assets.send_button} alt="send" />
      </div>
    </div>
  )
}

export default ChatBox
