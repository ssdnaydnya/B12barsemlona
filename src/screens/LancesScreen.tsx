import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionHeader } from "../components/SectionHeader";
import { VerifiedBadge } from "../components/SymbolAvatar";
import { useAuth } from "../state/AuthContext";
import { theme } from "../theme";

export function LancesScreen() {
  const { user } = useAuth();
  const [videoName, setVideoName] = useState<string | null>(null);
  const [comments, setComments] = useState<string[]>([]);
  const [commentText, setCommentText] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  type ChatMessage = { sender: string; senderIsAdmin: boolean; text: string; videoName?: string };
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatText, setChatText] = useState("");

  async function handleSendVideo() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permissão necessária", "Libere acesso à galeria para enviar vídeos dos lances.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: false,
      quality: 1
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    setVideoName(asset.fileName ?? "Vídeo selecionado");
    setComments([]);
    setCommentText("");
    Alert.alert("Lance selecionado", "O vídeo ficou pronto para envio.");
  }

  function handleAddComment() {
    const content = commentText.trim();
    if (!content) return;
    setComments((current) => [content, ...current]);
    setCommentText("");
  }

  function handleResetConversation() {
    setComments([]);
    setCommentText("");
  }

  return (
    <Screen>
      <SectionHeader eyebrow="B12 TV" title="Lances" action="🎥" />
      <View style={styles.panel}>
        <Text style={styles.title}>Enviar lance da galeria</Text>
        <Text style={styles.body}>Selecione apenas vídeos para registrar os melhores momentos do B12 Barsenlona.</Text>
        <AppButton title="Enviar vídeo" icon="cloud-upload" onPress={handleSendVideo} />
        <AppButton
          title={chatOpen ? "Fechar chat" : "Abrir chat"}
          icon="chatbubbles"
          variant="secondary"
          onPress={() => setChatOpen((prev) => !prev)}
        />
      </View>
      {videoName ? (
        <View style={styles.selected}>
          <Text style={styles.selectedLabel}>Vídeo escolhido</Text>
          <Text style={styles.selectedName}>{videoName}</Text>

          <View style={styles.commentsHeader}>
            <Text style={styles.commentsTitle}>Comentários</Text>
            <Text style={styles.commentsHint}>Como no TikTok, comente o lance em tempo real.</Text>
          </View>

          <View style={styles.commentInputRow}>
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Deixe seu comentário"
              placeholderTextColor={theme.colors.muted}
              style={styles.commentInput}
            />
            <AppButton title="Enviar" icon="send" variant="secondary" onPress={handleAddComment} />
          </View>

          {comments.length > 0 ? (
            <View style={styles.commentList}>
              {comments.map((comment, index) => (
                <View key={`${comment}-${index}`} style={styles.commentBubble}>
                  <Text style={styles.commentText}>{comment}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noComments}>Seja o primeiro a comentar o lance.</Text>
          )}
        </View>
      ) : null}

      {chatOpen ? (
        <View style={styles.chatPanel}>
          <Text style={styles.chatTitle}>Chat de lances</Text>
          {videoName ? <Text style={styles.videoRef}>Lance marcado: {videoName}</Text> : null}
          <Text style={styles.chatHint}>Converse aqui separado do vídeo. Apenas admins podem resetar a conversa.</Text>
          <View style={styles.commentInputRow}>
            <TextInput
              value={chatText}
              onChangeText={setChatText}
              placeholder="Escreva no chat"
              placeholderTextColor={theme.colors.muted}
              style={styles.commentInput}
            />
            <AppButton title="Enviar" icon="send" variant="secondary" onPress={() => {
              const message = chatText.trim();
              if (!message || !user) return;
              setChatMessages((current) => [
                {
                  sender: user.name,
                  senderIsAdmin: user.isAdmin,
                  text: message,
                  videoName: videoName ?? undefined
                },
                ...current
              ]);
              setChatText("");
            }} />
          </View>
          {user?.isAdmin ? (
            <AppButton title="Resetar conversa" icon="refresh" variant="ghost" onPress={() => setChatMessages([])} />
          ) : null}
          {chatMessages.length > 0 ? (
            <View style={styles.commentList}>
              {chatMessages.map((message, index) => (
                <View key={`${message.sender}-${message.text}-${index}`} style={styles.commentBubble}>
                  <View style={styles.messageHeader}>
                    <Text style={styles.commentSender}>{message.sender}</Text>
                    {message.senderIsAdmin ? <VerifiedBadge /> : null}
                  </View>
                  {message.videoName ? <Text style={styles.videoRef}>Lance: {message.videoName}</Text> : null}
                  <Text style={styles.commentText}>{message.text}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noComments}>Nenhuma mensagem no chat ainda.</Text>
          )}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.md
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: "900"
  },
  body: {
    color: theme.colors.muted,
    lineHeight: 22
  },
  selected: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.md
  },
  selectedLabel: {
    color: theme.colors.neon,
    fontWeight: "900"
  },
  selectedName: {
    color: theme.colors.text,
    marginTop: 4
  },
  commentsHeader: {
    gap: theme.spacing.xs
  },
  commentsTitle: {
    color: theme.colors.text,
    fontWeight: "900",
    fontSize: 18
  },
  commentsHint: {
    color: theme.colors.muted,
    fontSize: 13
  },
  commentInputRow: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    alignItems: "center"
  },
  commentInput: {
    flex: 1,
    minHeight: 44,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md
  },
  commentList: {
    gap: theme.spacing.sm
  },
  commentBubble: {
    backgroundColor: "rgba(94, 169, 255, 0.14)",
    borderRadius: theme.radius.md,
    padding: theme.spacing.md
  },
  commentText: {
    color: theme.colors.text
  },
  messageHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.xs
  },
  videoRef: {
    color: theme.colors.neon,
    fontWeight: "700",
    marginBottom: theme.spacing.xs
  },
  noComments: {
    color: theme.colors.muted,
    fontStyle: "italic"
  },
  commentSender: {
    color: theme.colors.admin,
    fontWeight: "700",
    marginBottom: 4
  },
  chatPanel: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
    marginTop: theme.spacing.md
  },
  chatTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900"
  },
  chatHint: {
    color: theme.colors.muted,
    fontSize: 13
  }
});
