import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

//Componente de Texto Padrão
import TextoPadrao from '../componentes/TextoPadrao'

export default function Sobre() {

  //Configuração do Vídeo
  const player = useVideoPlayer('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', player=>{ player.loop=true; player.play();});

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />
      <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode='contain'/>
      <TextoPadrao estiloEspecifico={styles.texto}>
        A Sil Fazendo Arte é uma empresa durante a pandemia de 2020 para distração e relaxamento de sua proprietária, Silvia, porém o dom dela não passou despercebido e começou a chamar atenção dos familiares, amigos, amigos dos amigos, familiares dos amigos e por aí seguiu!
        {'\n'}{'\n'}Hoje ela tem clientes de várias cidades, estados e até de outro país! 
        {'\n'}{'\n'}Todos os produtos são feitos com muito carinho e dedicação e os atendimentos são feitos apenas por WhatsApp ou Instagram.
        Veja como funciona 
      </TextoPadrao>
      <Image source={require('../assets/escolha_fitas.jpeg')} style={styles.imagem} resizeMode='contain'/>
      <VideoView player={player} style={styles.video} allowsPictureInPicture/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9900CC',
    paddingHorizontal: 16,
  },
  logo: {
    width: 300,
    height: 300,
    alignSelf: 'center',
  },
  imagem: {
    width: 300,
    height: 300,
    alignSelf: 'center',
    marginBottom: 20,
  },
  video: {
    width: 350,
    height: 275,
    alignSelf: 'center',
  },
  texto: {
    color: 'white',
  }
});