import { Server } from 'socket.io';

export const setupSocketHandlers = (io: Server) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Handle video stream
    socket.on('video-stream', (data) => {
      console.log('Received video stream data');
      // TODO: Process video data for computer vision analysis
      
      // Send back mock feedback for now
      socket.emit('vision-feedback', {
        posture: { score: 75, issues: [], suggestions: ['Keep shoulders back'] },
        eyeContact: { percentage: 60, quality: 3 },
        gestures: { frequency: 0.5, appropriateness: 4 }
      });
    });

    // Handle audio stream
    socket.on('audio-stream', (data) => {
      console.log('Received audio stream data');
      // TODO: Process audio data for transcription
      
      // Send back mock transcription for now
      socket.emit('transcription-update', {
        text: 'This is a mock transcription...',
        confidence: 0.95,
        timestamp: Date.now()
      });
    });

    // Handle session events
    socket.on('session-start', (config) => {
      console.log('Session started:', config);
      socket.emit('session-status', { status: 'started', sessionId: 'mock-session-id' });
    });

    socket.on('session-end', (sessionId) => {
      console.log('Session ended:', sessionId);
      socket.emit('session-status', { status: 'ended', sessionId });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
};