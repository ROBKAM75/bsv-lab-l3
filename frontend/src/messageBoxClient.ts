import { MessageBoxClient } from '@bsv/message-box-client'
import { WalletClient } from '@bsv/sdk'

// CONSTANTE: URL del servidor de mensajes
const MESSAGEBOX_HOST = 'https://messagebox.babbage.systems'

// VARIABLES GLOBALES: Instancias de los clientes que se reutilizan
let client: MessageBoxClient
let walletClient: WalletClient

/**
 * Inicializa el MessageBoxClient y WalletClient.
 * Esto se ejecuta UNA VEZ al arrancar la app.
 */
export async function initializeClient() {
  try {
    console.log('[initializeClient] Creando WalletClient...')
    
    // TODO 1: Crear el WalletClient
    // ¿Qué hace? Crea tu identidad digital
    // Parámetros:
    // - 'json-api': Tipo de conexión (API JSON local)
    // - 'localhost': Dónde está el servicio
    walletClient = new WalletClient('json-api', 'localhost')

    console.log('[initializeClient] Creando MessageBoxClient...')
    
    // Crear el cliente de mensajes con configuración
    client = new MessageBoxClient({
      host: MESSAGEBOX_HOST,           // Servidor de mensajes
      networkPreset: 'mainnet',        // Red BSV (mainnet = producción)
      walletClient,                    // Usa tu identidad
      enableLogging: true              // Logs para debugging
    })

    console.log('[initializeClient] Inicializando MessageBoxClient...')
    
    // Conectar al servidor
    await client.init()
    
    console.log('[initializeClient] ✅ MessageBoxClient inicializado correctamente.')
  } catch (error) {
    console.error('[initializeClient] ❌ Error:', error)
    throw error
  }
}

/**
 * Obtiene tu clave pública de identidad.
 * Esta es tu "dirección" única para recibir mensajes.
 */
export async function getMyIdentityKey(): Promise<string> {
  try {
    console.log('[getMyIdentityKey] Obteniendo clave pública de identidad...')
    
    // Pedir al wallet tu clave pública
    const { publicKey } = await walletClient.getPublicKey({ identityKey: true })
    
    console.log('[getMyIdentityKey] ✅ Clave obtenida:', publicKey)
    return publicKey
  } catch (error) {
    console.error('[getMyIdentityKey] ❌ Error:', error)
    throw error
  }
}

/**
 * Envía un mensaje a un destinatario.
 * @param recipient - Clave pública del destinatario
 * @param body - Contenido del mensaje
 */
export async function sendMessage(recipient: string, body: string) {
  try {
    console.log('[sendMessage] Enviando mensaje a:', recipient)
    
    // TODO 2: Enviar el mensaje
    // ¿Qué hace? Envía un mensaje encriptado al destinatario
    // Parámetros:
    // - recipient: A quién va dirigido
    // - messageBox: En qué "bandeja" se guarda
    // - body: El contenido del mensaje
    await client.sendMessage({
      recipient: recipient,
      messageBox: 'L3_inbox',
      body: body
    })
    
    console.log('[sendMessage] ✅ Mensaje enviado correctamente.')
  } catch (error) {
    console.error('[sendMessage] ❌ Error:', error)
    throw error
  }
}

/**
 * Lista todos los mensajes recibidos en la bandeja L3_inbox.
 */
export async function listMessages() {
  try {
    console.log('[listMessages] Listando mensajes de la bandeja...')
    
    // Obtener mensajes del servidor
    const messages = await client.listMessages({ messageBox: 'L3_inbox' })
    
    console.log('[listMessages] ✅ Mensajes obtenidos:', messages.length)
    return messages
  } catch (error) {
    console.error('[listMessages] ❌ Error:', error)
    throw error
  }
}

/**
 * Marca mensajes como leídos para eliminarlos de la bandeja.
 * @param messageIds - Array de IDs de mensajes a marcar
 */
export async function acknowledgeMessages(messageIds: string[]) {
  try {
    console.log('[acknowledgeMessages] Marcando mensajes como leídos:', messageIds)
    
    // Decirle al servidor: "Ya leí estos mensajes"
    await client.acknowledgeMessage({ messageIds })
    
    console.log('[acknowledgeMessages] ✅ Mensajes marcados correctamente.')
  } catch (error) {
    console.error('[acknowledgeMessages] ❌ Error:', error)
    throw error
  }
}