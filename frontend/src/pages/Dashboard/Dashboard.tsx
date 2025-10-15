import React from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import HistoryIcon from '@mui/icons-material/History';
import AnalyticsIcon from '@mui/icons-material/Analytics';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleStartSession = () => {
    navigate('/session');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Presenter Prep AI
        </Typography>
        <Typography variant="h6" component="h2" gutterBottom align="center" color="text.secondary">
          Improve your presentation skills with AI-powered feedback
        </Typography>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          {/* Quick Start Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <PlayArrowIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Start New Session
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Begin a new presentation practice session with live feedback on your body language, 
                  voice, and presentation skills.
                </Typography>
              </CardContent>
              <CardActions>
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={handleStartSession}
                  startIcon={<PlayArrowIcon />}
                  fullWidth
                >
                  Start Practicing
                </Button>
              </CardActions>
            </Card>
          </Grid>

          {/* Session History Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <HistoryIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Session History
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Review your past presentation sessions, track your progress, and see detailed 
                  feedback and analytics.
                </Typography>
              </CardContent>
              <CardActions>
                <Button 
                  variant="outlined" 
                  size="large"
                  startIcon={<HistoryIcon />}
                  fullWidth
                  disabled
                >
                  View History (Coming Soon)
                </Button>
              </CardActions>
            </Card>
          </Grid>

          {/* Analytics Card */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <AnalyticsIcon sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Performance Analytics
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Track your improvement over time with detailed analytics on:
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <Typography variant="body2">
                      • Body language and posture
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Typography variant="body2">
                      • Speaking pace and clarity
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Typography variant="body2">
                      • Eye contact and engagement
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
              <CardActions>
                <Button 
                  variant="outlined" 
                  startIcon={<AnalyticsIcon />}
                  disabled
                >
                  View Analytics (Coming Soon)
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>

        {/* Feature Preview */}
        <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
          <Typography variant="h5" component="h3" gutterBottom align="center">
            MVP Features
          </Typography>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Box textAlign="center">
                <Typography variant="h6" color="primary.main">Live Camera</Typography>
                <Typography variant="body2">Real-time video analysis</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box textAlign="center">
                <Typography variant="h6" color="primary.main">Speech Recognition</Typography>
                <Typography variant="body2">Live transcription & analysis</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box textAlign="center">
                <Typography variant="h6" color="primary.main">Feedback Engine</Typography>
                <Typography variant="body2">AI-powered insights (placeholder)</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box textAlign="center">
                <Typography variant="h6" color="primary.main">Local Storage</Typography>
                <Typography variant="body2">Save & review sessions</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;