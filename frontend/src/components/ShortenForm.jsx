import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

export default function ShortenForm({ onShorten }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!originalUrl.trim()) {
      alert("Please enter a URL!");
      return;
    }

    const newLink = {
      originalUrl: originalUrl.trim(),
      validity: parseInt(validity),
      shortcode: shortcode.trim() || Math.random().toString(36).substring(2,7)
    };

    onShorten(newLink);
    setOriginalUrl("");
    setValidity("");
    setShortcode("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Original URL"
          value={originalUrl}
          onChange={e => setOriginalUrl(e.target.value)}
          fullWidth
        />
        <TextField
          label="Validity (minutes, optional)"
          value={validity}
          onChange={e => setValidity(e.target.value)}
        />
        <TextField
          label="Custom Shortcode (optional)"
          value={shortcode}
          onChange={e => setShortcode(e.target.value)}
        />
        <Button variant="contained" type="submit">Shorten</Button>
      </Stack>
    </form>
  );
}
