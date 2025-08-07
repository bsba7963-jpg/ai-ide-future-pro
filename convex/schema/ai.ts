// Schema for chat memory, agent logs, etc.
export const schema = {
  messages: {
    fields: {
      userId: 'string',
      role: 'string',
      content: 'string',
      createdAt: 'number',
    }
  },
  agentLogs: {
    fields: {
      agent: 'string',
      input: 'string',
      output: 'string',
      createdAt: 'number',
    }
  }
};