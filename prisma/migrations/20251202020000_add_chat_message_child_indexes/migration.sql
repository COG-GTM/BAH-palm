-- CreateIndex
CREATE INDEX "ChatArtifact_chatMessageId_idx" ON "ChatArtifact"("chatMessageId");

-- CreateIndex
CREATE INDEX "ChatMessageCitation_chatMessageId_idx" ON "ChatMessageCitation"("chatMessageId");

-- CreateIndex
CREATE INDEX "ChatMessageFollowUp_chatMessageId_idx" ON "ChatMessageFollowUp"("chatMessageId");

