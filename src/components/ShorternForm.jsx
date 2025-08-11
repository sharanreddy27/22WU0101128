import React from 'react';
import { Grid, TextField, IconButton, Paper } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ShortenForm({ index, data, onChange, onRemove, removable }) {
  return (
    <Paper sx={{ p: 2 }}>
      <Grid container spacing={1} alignItems="center">
        <Grid item xs={7}>
          <TextField
            fullWidth
            label="Long URL"
            value={data.longUrl || ''}
            onChange={e => onChange(index, 'longUrl', e.target.value)}
          />
        </Grid>
        <Grid item xs={2}>
          <TextField
            fullWidth
            label="Validity (min)"
            value={data.validity || ''}
            onChange={e => onChange(index, 'validity', e.target.value)}
          />
        </Grid>
        <Grid item xs={2}>
          <TextField
            fullWidth
            label="Preferred shortcode"
            value={data.shortcode || ''}
            onChange={e => onChange(index, 'shortcode', e.target.value)}
          />
        </Grid>
        <Grid item xs={1}>
          {removable && (
            <IconButton onClick={() => onRemove(index)}>
              <DeleteIcon />
            </IconButton>
          )}
        </Grid>
      </Grid>
    </Paper>
  );
}