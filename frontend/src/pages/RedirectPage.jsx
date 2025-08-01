import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Log } from "../services/logger";

export default function RedirectPage() {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function redirect() {
      await Log("frontend", "info", "RedirectPage", `Redirect attempt: ${shortcode}`);

      const stored = JSON.parse(localStorage.getItem("shortLinks") || "[]");
      const found = stored.find(link => link.shortcode === shortcode);

      if (found) {
        window.location.href = found.originalUrl;
      } else {
        await Log("frontend", "error", "RedirectPage", "Shortcode not found");
        alert("Short link not found!");
        navigate("/");
      }
    }
    redirect();
  }, [shortcode, navigate]);

  return <div>Redirecting...</div>;
}
