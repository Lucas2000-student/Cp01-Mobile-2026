import { View, Text, StyleSheet } from "react-native";

//Professor, não vou mentir, estilização aqui é IA! 
//não quero entregar coisa feia me desculpe.

type Props = {
  titulo: string;
  subtitulo: string;
  info: string;
  tipo: "sucesso" | "erro";
};

export default function StatusCard({ titulo, subtitulo, info, tipo }: Props) {
  const cor = tipo === "sucesso" ? "#2e7d32" : "#c62828";

  return (
    <View style={styles.container}>
      <View style={[styles.card, { borderTopColor: cor }]}>
        <Text style={[styles.titulo, { color: cor }]}>{titulo}</Text>
        <Text style={styles.subtitulo}>{subtitulo}</Text>
        <Text style={styles.info}>{info}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
  },
  card: {
    backgroundColor: "#fff",
    padding: 32,
    borderRadius: 16,
    alignItems: "center",
    width: "80%",
    borderTopWidth: 4,          // ⬅ aqui muda a cor da borda por tipo
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,            // ⬅ espaçamento entre título e subtítulo
  },
  subtitulo: {
    fontSize: 16,
    color: "#555",
    marginBottom: 16,           // ⬅ espaçamento entre subtítulo e info
  },
  info: {
    fontSize: 14,
    color: "#333",
  },
});