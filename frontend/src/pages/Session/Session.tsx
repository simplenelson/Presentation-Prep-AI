import React, { useState, useRef, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  Alert,
  Chip,
  LinearProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import VideocamIcon from '@mui/icons-material/Videocam';
import MicIcon from '@mui/icons-material/Mic';
import StopIcon from '@mui/icons-material/Stop';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

interface SessionState {
  isRecording: boolean;
  isLive: boolean;
  duration: number;
  transcriptText: string;
}

const Session: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [session, setSession] = useState<SessionState>({
    isRecording: false,
    isLive: false,
    duration: 0,
    transcriptText: ''
  });
  const [cameraError, setCameraError] = useState<string>('');

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (session.isRecording) {
      interval = setInterval(() => {
        setSession(prev => ({ ...prev, duration: prev.duration + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [session.isRecording]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setSession(prev => ({ ...prev, isLive: true }));
        setCameraError('');
      }
    } catch (error) {
      setCameraError('Unable to access camera and microphone. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setSession(prev => ({ ...prev, isLive: false, isRecording: false }));
    }
  };

  const startRecording = () => {
    setSession(prev => ({ ...prev, isRecording: true, duration: 0 }));
    // TODO: Implement actual recording logic
  };

  const stopRecording = () => {
    setSession(prev => ({ ...prev, isRecording: false }));
    // TODO: Save recording and process feedback
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ my: 2 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Presentation Session
          </Typography>
          <Button variant="outlined" onClick={() => navigate('/')}>
            Back to Dashboard
          </Button>
        </Box>

        {/* Error Alert */}
        {cameraError && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {cameraError}
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Camera Feed */}
          <Grid item xs={12} lg={8}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">Video Feed</Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip 
                      icon={<VideocamIcon />} 
                      label={session.isLive ? 'Live' : 'Offline'} 
                      color={session.isLive ? 'success' : 'default'}
                      size="small"
                    />
                    <Chip 
                      icon={<MicIcon />} 
                      label={session.isRecording ? 'Recording' : 'Ready'} 
                      color={session.isRecording ? 'error' : 'default'}
                      size="small"
                    />
                  </Box>
                </Box>
                
                <Box sx={{ 
                  position: 'relative', 
                  bgcolor: '#000', 
                  borderRadius: 1,
                  minHeight: 400,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {session.isLive ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      style={{
                        width: '100%',
                        height: '400px',
                        objectFit: 'cover',
                        borderRadius: '4px'
                      }}
                    />
                  ) : (
                    <Typography variant="h6" color="white">
                      Camera feed will appear here
                    </Typography>
                  )}
                  
                  {session.isRecording && (
                    <Box sx={{ 
                      position: 'absolute', 
                      top: 16, 
                      left: 16,
                      bgcolor: 'rgba(0,0,0,0.8)',
                      color: 'white',
                      px: 2,
                      py: 1,
                      borderRadius: 1
                    }}>
                      <Typography variant="h6" color="error.main">
                        REC {formatTime(session.duration)}
                      </Typography>
                    </Box>
                  )}
                </Box>

                {/* Camera Controls */}
                <Box sx={{ display: 'flex', gap: 2, mt: 2, justifyContent: 'center' }}>
                  {!session.isLive ? (
                    <Button
                      variant="contained"
                      startIcon={<VideocamIcon />}
                      onClick={startCamera}
                      size="large"
                    >
                      Start Camera
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outlined"
                        startIcon={<StopIcon />}
                        onClick={stopCamera}
                      >
                        Stop Camera
                      </Button>
                      {!session.isRecording ? (
                        <Button
                          variant="contained"
                          color="error"
                          startIcon={<PlayArrowIcon />}
                          onClick={startRecording}
                          size="large"
                        >
                          Start Recording
                        </Button>
                      ) : (
                        <Button
                          variant="contained"
                          color="primary"
                          startIcon={<StopIcon />}
                          onClick={stopRecording}
                          size="large"
                        >
                          Stop Recording
                        </Button>
                      )}
                    </>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Side Panel */}
          <Grid item xs={12} lg={4}>
            <Grid container spacing={2}>
              {/* Live Feedback */}
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Live Feedback
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Real-time analysis will appear here during recording.
                    </Typography>
                    
                    {session.isRecording ? (
                      <Box>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="subtitle2">Posture Score</Typography>
                          <LinearProgress variant="determinate" value={75} sx={{ mt: 1 }} />
                          <Typography variant="caption">75% - Good</Typography>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="subtitle2">Eye Contact</Typography>
                          <LinearProgress variant="determinate" value={60} color="warning" sx={{ mt: 1 }} />
                          <Typography variant="caption">60% - Needs improvement</Typography>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="subtitle2">Speaking Pace</Typography>
                          <LinearProgress variant="determinate" value={85} color="success" sx={{ mt: 1 }} />
                          <Typography variant="caption">85% - Excellent</Typography>
                        </Box>
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Start recording to see live feedback
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>

              {/* Transcription */}
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Live Transcription
                    </Typography>
                    <Box sx={{ 
                      minHeight: 150, 
                      maxHeight: 200, 
                      overflow: 'auto', 
                      bgcolor: 'grey.50', 
                      p: 2, 
                      borderRadius: 1 
                    }}>
                      {session.isRecording ? (
                        <Typography variant="body2">
                          [Live transcription will appear here as you speak...]
                          <br /><br />
                          <em>Note: This is a placeholder. Real transcription will be implemented using Web Speech API.</em>
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Start recording to see live transcription
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Session Info */}
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Session Info
                    </Typography>
                    <Typography variant="body2">
                      <strong>Duration:</strong> {formatTime(session.duration)}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Status:</strong> {session.isRecording ? 'Recording' : 'Ready'}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Camera:</strong> {session.isLive ? 'Active' : 'Inactive'}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Session;