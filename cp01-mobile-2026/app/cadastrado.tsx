import { useLocalSearchParams } from "expo-router";
import StatusCard from "@/components/StatusCard";


export default function UsuarioCadastrado() {
  const dados = useLocalSearchParams();
  return (
    <StatusCard
      tipo="sucesso"
      titulo="🎉 Usuário Cadastrado!"
      subtitulo="Bem vindo ao nosso app!"
      info={`📧 ${dados.email}`}
    />
  );
}