import React, { useEffect, useState } from 'react'
import {
  initializeClient,
  getMyIdentityKey,
  sendMessage,
  listMessages,
  acknowledgeMessages
} from './messageBoxClient'
import type { PeerMessage } from '@bsv/message-box-client'

// Ya no necesitamos definir PeerMessage porque lo importamos de la librería

export default function App() {
  // ========================================
  // 1. ESTADO - Variables que cambian
  // ========================================
  
  // Para el formulario de envío
  const [recipient, setRecipient] = useState('')      // A quién enviar
  const [messageBody, setMessageBody] = useState('')  // Qué enviar
  
  // Para la lista de mensajes
  const [messages, setMessages] = useState<PeerMessage[]>([])  // Mensajes recibidos
  const [selectedMessageIds, setSelectedMessageIds] = useState<string[]>([])  // Cuáles marcar
  
  // Tu identidad
  const [identityKey, setIdentityKey] = useState<string | null>(null)  // Tu clave pública

  // ========================================
  // 2. EFECTO - Código que se ejecuta al inicio
  // ========================================
  
  useEffect(() => {
    // Función de inicialización
    const init = async () => {
      try {
        console.log('[App] Inicializando cliente...')
        
        // Conectar al servidor de mensajes
        await initializeClient()
        
        // Obtener tu clave de identidad
        const key = await getMyIdentityKey()
        setIdentityKey(key)
        
        console.log('[App] ✅ Inicialización completa')
      } catch (err) {
        console.error('[App] ❌ Error de inicialización:', err)
      }
    }
    
    // Ejecutar la inicialización
    init()
  }, [])  // Array vacío = solo se ejecuta una vez

  // ========================================
  // 3. FUNCIONES - Qué pasa cuando el usuario hace algo
  // ========================================
  
  /**
   * Enviar un mensaje
   */
  const handleSend = async () => {
    try {
      // Validar que haya datos
      if (!recipient || !messageBody) {
        alert('Recipient and Message Body are required.')
        return
      }
      
      console.log('[handleSend] Enviando mensaje...')
      
      // Llamar a la función de messageBoxClient
      await sendMessage(recipient, messageBody)
      
      alert('Message sent successfully!')
      
      // Limpiar el formulario
      setMessageBody('')
    } catch (error) {
      console.error('[handleSend] ❌ Error:', error)
      alert('Failed to send message.')
    }
  }

  /**
   * Listar mensajes recibidos
   */
  const handleListMessages = async () => {
    try {
      console.log('[handleListMessages] Obteniendo mensajes...')
      
      // TODO 3: Llamar a listMessages y actualizar el estado
      const retrievedMessages = await listMessages()
      setMessages(retrievedMessages)
      
      console.log('[handleListMessages] ✅ Mensajes obtenidos:', retrievedMessages.length)
    } catch (error) {
      console.error('[handleListMessages] ❌ Error:', error)
      alert('Failed to list messages.')
    }
  }

  /**
   * Marcar mensajes seleccionados como leídos
   */
  const handleAcknowledge = async () => {
    try {
      // Validar que haya mensajes seleccionados
      if (selectedMessageIds.length === 0) {
        alert('Please select messages to acknowledge.')
        return
      }
      
      console.log('[handleAcknowledge] Marcando mensajes como leídos...')
      
      // TODO 4: Llamar a acknowledgeMessages
      await acknowledgeMessages(selectedMessageIds)
      
      alert('Messages acknowledged!')
      
      // Refrescar la lista
      await handleListMessages()
      
      // Limpiar selección
      setSelectedMessageIds([])
      
      console.log('[handleAcknowledge] ✅ Mensajes marcados')
    } catch (error) {
      console.error('[handleAcknowledge] ❌ Error:', error)
      alert('Failed to acknowledge messages.')
    }
  }

  /**
   * Marcar/desmarcar un mensaje para acknowledge
   */
  const toggleSelectMessage = (messageId: string) => {
    setSelectedMessageIds(prev =>
      prev.includes(messageId)
        ? prev.filter(id => id !== messageId)  // Si está, quitarlo
        : [...prev, messageId]                 // Si no está, agregarlo
    )
  }

  // ========================================
  // 4. RENDER - Lo que se ve en pantalla
  // ========================================
  
  // TODO 5: Mostrar "loading" mientras se obtiene la identidad
  if (identityKey === null) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <p>Fetching identity key...</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Lab L-3 Implementing a Basic Messaging Application</h1>

      {/* Mostrar tu clave de identidad */}
      <p>
        <strong>Your Identity Key:</strong>
        <br />
        <code style={{ 
          backgroundColor: '#f0f0f0', 
          padding: '0.5rem', 
          borderRadius: '4px',
          display: 'block',
          marginTop: '0.5rem',
          wordBreak: 'break-all'
        }}>
          {identityKey}
        </code>
      </p>

      {/* Formulario para enviar mensajes */}
      <div style={{ marginBottom: '1rem' }}>
        <label><strong>Recipient Identity Key:</strong></label>
        <br />
        <input
          type="text"
          value={recipient}
          onChange={e => setRecipient(e.target.value)}
          placeholder="Enter recipient public key"
          style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label><strong>Message Body:</strong></label>
        <br />
        <textarea
          value={messageBody}
          onChange={e => setMessageBody(e.target.value)}
          placeholder="Enter message"
          style={{ width: '100%', height: '100px', padding: '0.5rem', marginTop: '0.25rem' }}
        />
      </div>

      {/* Botones de acción */}
      <div style={{ marginBottom: '1rem' }}>
        <button 
          onClick={handleSend} 
          style={{ 
            marginRight: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Send Message
        </button>
        <button 
          onClick={handleListMessages} 
          style={{ 
            marginRight: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          List Messages
        </button>
        <button 
          onClick={handleAcknowledge}
          style={{ 
            padding: '0.5rem 1rem',
            backgroundColor: '#ffc107',
            color: 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Acknowledge Selected
        </button>
      </div>

      {/* Lista de mensajes */}
      <h2>Inbox</h2>
      {messages.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {messages.map(msg => (
            <li 
              key={msg.messageId} 
              style={{ 
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: '#f9f9f9',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            >
              <input
                type="checkbox"
                checked={selectedMessageIds.includes(msg.messageId)}
                onChange={() => toggleSelectMessage(msg.messageId)}
                style={{ marginRight: '0.5rem' }}
              />
              <strong>From:</strong> {msg.sender}
              <br />
              <strong>Message:</strong>{' '}
              {typeof msg.body === 'string'
                ? msg.body
                : JSON.stringify(msg.body)}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}