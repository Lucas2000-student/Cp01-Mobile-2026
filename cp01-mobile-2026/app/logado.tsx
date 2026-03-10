import { useLocalSearchParams } from "expo-router";
import StatusCard from "@/components/StatusCard";


export default function UsuarioLogado() {
  const dados = useLocalSearchParams();
  return (
    <StatusCard
      tipo="sucesso"
      titulo="✅ Usuário Logado!"
      subtitulo="Bem vindo de volta!"
      info={`📧 ${dados.email}`}
    />
  );
}