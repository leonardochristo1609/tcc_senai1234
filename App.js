import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ImageBackground, Image, TouchableOpacity } from 'react-native';
import Home from './home';
import RetiradaDevolucao from './RetiradaDevolucao';
import AdminCadastro from './admin_cadastro'; // 1. Importado aqui

export default function App() {
  const [usuario, setUsuario] = useState('leo@gmail.com');
  const [senha, setSenha] = useState('1234');
  const [telaAtual, setTelaAtual] = useState('login');
  const [tipoOperacaoInicial, setTipoOperacaoInicial] = useState('Retirada');

  const lidarComLogin = () => {
    if (usuario === 'leo@gmail.com' && senha === '1234') {
      setTelaAtual('home');
    } else {
      alert('Erro de Autenticação: Você errou alguma das credenciais. Verifique seu usuário e senha.');
    }
  };

  const navegarParaFormulario = (tipo) => {
    setTipoOperacaoInicial(tipo);
    setTelaAtual('retiradaDevolucao');
  };

  if (telaAtual === 'home') {
    return (
      <Home 
        onLogout={() => setTelaAtual('login')} 
        onNavegarOperacao={navegarParaFormulario}
        onNavegarCadastro={() => setTelaAtual('adminCadastro')} // 2. Ligado ao botão da Home
      />
    );
  }

  if (telaAtual === 'retiradaDevolucao') {
    return (
      <RetiradaDevolucao 
        onVoltar={() => setTelaAtual('home')} 
        usuarioPadrao={usuario} 
        tipoInicial={tipoOperacaoInicial}
      />
    );
  }

  // 3. Ecrã de Cadastro de Utilizadores/Admin
  if (telaAtual === 'adminCadastro') {
    return (
      <AdminCadastro 
        onVoltar={() => setTelaAtual('home')} 
      />
    );
  }

  return (
    <ImageBackground
      source={require('./assets/roger.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('./assets/senaicanto.png')} 
            style={styles.logoSenai} 
            resizeMode="contain" 
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>PÁGINA DE LOGIN</Text>
          <Text style={styles.subtitulo}>Insira suas credenciais para acessar</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Usuário</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu usuário"
              placeholderTextColor="#888"
              autoCapitalize="none"
              value={usuario}
              onChangeText={setUsuario}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#888"
              secureTextEntry={true}
              value={senha}
              onChangeText={setSenha}
            />
          </View>

          <TouchableOpacity style={styles.botaoLogin} onPress={lidarComLogin}>
            <Text style={styles.textoBotao}>ENTRAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.45)', justifyContent: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 70 },
  logoContainer: { alignItems: 'center', marginBottom: 20 },
  logoSenai: { width: 180, height: 70 },
  card: { backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: 16, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  titulo: { fontSize: 20, textAlign: 'center', fontWeight: '700', color: '#1a1a1a', marginBottom: 4 },
  subtitulo: { fontSize: 13, textAlign: 'center', color: '#666666', marginBottom: 20 },
  inputGroup: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#333333', marginBottom: 6 },
  input: { backgroundColor: '#F5F5F7', paddingVertical: 12, paddingHorizontal: 16, fontSize: 15, color: '#000000', borderRadius: 8, borderWidth: 1, borderColor: '#E0E0E0' },
  botaoLogin: { backgroundColor: '#0056b3', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#ffffff', fontSize: 15, fontWeight: 'bold', letterSpacing: 0.5 },
});