import React, { useState, useEffect } from "react";
import ShortenForm from "../components/ShortenForm";
import ShortLinksList from "../components/ShortLinksList";
import { Log } from "../services/logger";
import { Typography, Container } from "@mui/material";

export default function HomePage() {
  const [shortLinks, setShortLinks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortLinks") || "[]");
    setShortLinks(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("shortLinks", JSON.stringify(shortLinks));
  }, [shortLinks]);

  const handleShorten = async (newLink) => {
    await Log("frontend", "info", "HomePage", "User tried to shorten URL");

    const exists = shortLinks.find(link => link.shortcode === newLink.shortcode);
    if (exists) {
      await Log("frontend", "error", "HomePage", "Shortcode already exists");
      alert("Shortcode already exists! Try another one.");
      return;
    }

    if (!newLink.validity || isNaN(newLink.validity)) {
      newLink.validity = 30;
    }

    setShortLinks([...shortLinks, newLink]);
    await Log("frontend", "info", "HomePage", "URL shortened successfully");
  };

  return (
    <Container maxWidth="xl" style={{ marginTop: "2rem" ,backgroundColor:"white",marginLeft:"50%",color:"black",padding:"50px",borderRadius:"10px"}}>
      <Typography variant="h4" gutterBottom>React URL Shortener</Typography>
      <ShortenForm onShorten={handleShorten} />
      <ShortLinksList links={shortLinks} />
    </Container>
  );
}
