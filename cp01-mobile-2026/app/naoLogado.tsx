import { useLocalSearchParams } from "expo-router";
import StatusCard from "@/components/StatusCard";


export default function UsuarioNaoLogado() {
  const dados = useLocalSearchParams();
  return (
    <StatusCard
      tipo="erro"
      titulo="❌ Usuário não logado"
      subtitulo="Verificamos que houve um erro no login"
      info={String(dados.erro)}
    />
  );
}