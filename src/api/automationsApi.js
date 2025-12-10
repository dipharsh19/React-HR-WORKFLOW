const MOCK_AUTOMATIONS = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'notify_slack', label: 'Notify Slack Channel', params: ['channel', 'message'] },
]

export async function fetchAutomations() {
  await new Promise((res) => setTimeout(res, 150))
  return MOCK_AUTOMATIONS
}
