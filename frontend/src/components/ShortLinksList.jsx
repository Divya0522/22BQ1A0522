import React from "react";
import { List, ListItem, ListItemText } from "@mui/material";

export default function ShortLinksList({ links }) {
  return (
    <List>
      {links.map(link => (
        <ListItem key={link.shortcode}>
          <ListItemText
            primary={`/${link.shortcode} → ${link.originalUrl}`}
            secondary={`Valid for: ${link.validity} min`}
          />
        </ListItem>
      ))}
    </List>
  );
}
