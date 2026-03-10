import { useLocalSearchParams } from "expo-router";
import StatusCard from "@/components/StatusCard";


export default function UsuarioNaoCadastrado() {
  const dados = useLocalSearchParams();
  return (
    <StatusCard
      tipo="erro"
      titulo="❌ Usuário não cadastrado"
      subtitulo="Verificamos que houve um erro no cadastro"
      info={String(dados.erro)}
    />
  );
}