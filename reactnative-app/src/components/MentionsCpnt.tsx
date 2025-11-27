/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

const MentionsCpnt = () => {
  return (
    <ScrollView>
       <Text style={styles.label}>
           1. Informations légales
            Le site www.zoonova.fr est édité par NACREALE, SAS enregistrée au registre du commerce et des sociétés de Bobigny sous le numéro 517 466 058.
            Son siège social se trouve au 5 rue George Sand, 93430 Villetaneuse
            Éditeur du site : NACREALE Editions.
            Directrice de la publication : Nacreale Editions
            Hébergement : IONOS
         </Text>
        <Text style={styles.label}>
           2. Service Client
            Contact : hello@zoonova.fr
         </Text>	
        
        <Text style={styles.label}>
           3. Protection des données personnelles
            Conformément à la loi informatique et libertés N° 78-17 du 06 janvier 1978, vous pouvez à tout moment modifier ou supprimer les renseignements liés à votre inscription. Ces informations vous concernant sont confidentielles, le propriétaire du site s’engage donc à les protéger.
            Vous disposez d’un droit d’accès, de modification, de rectification et de suppression des données qui vous concernent (art. 34 de la loi « Informatique et Libertés »). Vous pouvez exercer ce droit directement sur le site ou en nous contactant aux coordonnées indiquées ci-dessus.
         </Text>
       <Text style={styles.label}>
           Loi RGPD
            Pour vous permettre d’acheter sur www.zoonova.fr, nous devons collecter votre nom, email, adresse ainsi que votre numéro de téléphone
            Le 25 mai 2018 est entré en vigueur le Règlement général sur la Protection des Données (règlement européen n° 2016/679). Dans le cadre de ce nouveau règlement, NACREALE ÉDITIONS vous confirme que vos données personnelles ne sont JAMAIS transmises à des tiers, car confidentielles. Notre base de données ne servira JAMAIS à des fins commerciales, et ne sera JAMAIS échangée, vendue ni cédée.
         </Text>

       <Text style={styles.label}>
           4. Cookies
            L’utilisateur est informé, lors de ses visites sur le site qu’un cookie peut s’installer automatiquement sur son logiciel de navigation. Il ne servira pas à l’identifier, mais à enregistrer des informations relatives à sa navigation sur le site internet afin de lui faciliter sa navigation. Toutefois, l’utilisateur pourra désactiver ce cookie en effectuant les paramétrages dans son propre logiciel de navigation. L’utilisateur dispose d’un droit d’accès, de rectification ou de suppression des données personnelles communiquées par le biais des cookies.
         </Text>

       <Text style={styles.label}>
           5. Propriété intellectuelle
            Tous les éléments du site sont et restent la propriété intellectuelle et exclusive de NACREALE ÉDITIONS.
            Toute reproduction, exploitation, rediffusion ou utilisation à quelque titre que ce soit, même partiellement, des éléments du site qu’ils soient logiciels, visuels ou sonores est formellement interdit ; sans un accord explicite de NACREALE ÉDITIONS.
         </Text>
    </ScrollView>
  )
}

export default MentionsCpnt

const styles = StyleSheet.create({
    label: { padding:10, marginBottom: 10 },
})