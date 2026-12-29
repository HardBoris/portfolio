# Portfólio

O aplicativo faz parte do curso de React-Native da DIO. Foi solicitado que o aplicativo inicie com uma tela mostrando os links das redes sociais e uma foto, porém, eu decidi colocar nesta primeira tela o meu logo. Já na segunda tela tem a minha foto e uma listagem das Skills e o nivel de cada uma delas. É importante salientar que eu coloquei nivel 4 porque mesmo sentindo-me muito a vontade com essas tecnologias, reconheço que ainda posso aprender muito mais.

## Tecnologias

- React Native
- Typescript
- Expo

## Como executar

```bash
git clone https://github.com/HardBoris/portfolio.git
cd portfolio
npm install
npm expo start

```

## Funcionalidades

- [x] Componente LinkerBG
- [x] Componente LevelCardBG
- [x] Componente ImageBG

## Componentes

Neste aplicativo temos duas telas e a navegação entre elas foi implementada com tabs [@react-navigation/bottom-tabs](https://reactnavigation.org/docs/bottom-tab-navigator/). Para nosso aplicativo somente foram necessarios três componentes:

### LinkerBG

Componente com aparência de Button porém, só serve para links, recebe endereços web e de email. De fácil implementação e estilização.

### LevelCardBG

Neste componente vai renderizar um logo da [Skill Icons](https://skillicons.dev/) seguido de cinco estrelas que indicam o nivel da skill. É mais um componente visual do que funcional. Tanto o icone, quanto a url recebe nas props.

### ImageBG

Este componente também é visual e renderiza uma imagem dentro de um marco. Nas props recebe a imagem e opcionalmente pode configurar o marco para circle.

## Agradecimentos

- [@felipeAguiarCode](https://github.com/felipeAguiarCode): Instrutor
- [Formação React Native Developer](https://web.dio.me/track/45508cef-3ce8-48ca-9b1b-781fe6d3da05)

## Autor

Boris Gaibor ([GitHub](https://github.com/HardBoris))
