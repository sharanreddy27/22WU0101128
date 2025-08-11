import React from 'react';
import { Card, CardContent, Typography, Button, Stack } from '@mui/material';

export default function ShortenResultCard({ mapping }) {
  const shortUrl = `${window.location.origin}/${mapping.shortcode}`;

  return (
    <Card sx={{ mb: 1 }}>
      <CardContent>
        <Typography variant="subtitle2">Original</Typography>
        <Typography paragraph>{mapping.longUrl}</Typography>

        <Typography variant="subtitle2">Short Link</Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography>{shortUrl}</Typography>
          <Button size="small" onClick={() => navigator.clipboard.writeText(shortUrl)}>Copy</Button>
          <Button size="small" onClick={() => window.open(shortUrl, '_blank')}>Open</Button>
        </Stack>

        <Typography sx={{ mt: 1 }} color="text.secondary">
          Expires: {new Date(mapping.expiresAt).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}