"use client";

import React from "react";
import { AasiCopilotChatbot, AasiCopilotChatbotProps } from "./AasiCopilotChatbot";

export interface ChatPanelProps extends AasiCopilotChatbotProps {}

export const ChatPanel: React.FC<ChatPanelProps> = (props) => {
  return <AasiCopilotChatbot {...props} />;
};

export default ChatPanel;
