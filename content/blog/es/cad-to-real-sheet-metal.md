---
title: "Del diseño a la fábrica: ¿por qué no se puede fabricar todo lo que dibujas?"
slug: cad-to-real-sheet-metal
description: "Entender la plegadora, los límites de las herramientas y la diferencia entre el modelo de ordenador y la pieza real."
author: "MSADDI.EST"
lang: "es"
series: Del diseño a la fábrica
level: Principiante
article_number: 11
cover_image: /images/blog/assets/es/11-01-press-brake.svg
---

# Del diseño a la fábrica: ¿por qué no se puede fabricar todo lo que dibujas?

En el ordenador puedes dibujar un ángulo o una caja cerrada en segundos. Pero en la fábrica el metal necesita una máquina, una herramienta y espacio para moverse. Un diseño fabricable significa pensar en estos pasos antes de pulsar el botón de enviar el archivo.

## 1. Conoce la plegadora

La plegadora tiene una herramienta superior llamada punzón y una herramienta inferior llamada matriz. En el plegado al aire, el punzón desciende y empuja la chapa dentro de la abertura de la matriz. El material se dobla en lugar de cortarse.

![La chapa antes y durante el plegado: tres puntos de contacto, con holgura sobre el fondo de la matriz.](/images/blog/assets/es/11-01-press-brake.svg)

No todos los punzones tienen la misma forma. El punzón recto sirve para muchas formas, mientras que el punzón de cuello de cisne (Gooseneck) deja espacio para los bordes ya plegados. Un punzón afilado, con la matriz adecuada, permite ángulos internos más pequeños. Cada herramienta tiene un límite de carga y un sistema de sujeción que conviene revisar.

![Secciones típicas de un punzón recto, afilado y de cuello de cisne.](/images/blog/assets/es/11-03-punch-profiles.svg)

La matriz inferior puede tener una sola abertura en V, dos aberturas contiguas o aberturas en varias caras. El ancho de la abertura en V influye en la capacidad de plegado, en el radio y en la fuerza necesaria.

![Matrices de 1V, 2V y 4V.](/images/blog/assets/es/11-04-die-profiles.svg)


## 2. La herramienta necesita espacio

Un borde retornado puede verse bien en el modelo, pero impide la entrada del punzón. La solución puede ser modificar la forma, elegir otra herramienta o cambiar el orden de plegado, tras consultarlo con la fábrica.

![La misma pieza: el borde retornado choca con el punzón recto, mientras que el de cuello de cisne puede dar más holgura.](/images/blog/assets/es/11-02-tool-access.svg)

No basta con que el ángulo sea posible sobre el papel; toda la forma de la pieza debe pasar junto a la herramienta y su portaútiles sin chocar, y debe poder extraerse después del plegado.


## 3. El metal no es un material rígido e inmutable

Al retirar el punzón, el ángulo puede abrirse un poco. Es el fenómeno de la recuperación elástica, que varía según el material y la herramienta.

## 4. No dibujes el desarrollo a ojo

El patrón plano que se va a cortar debe tener en cuenta el cambio de longitud en la zona de plegado. Acuerda con la fábrica los datos del material y de la herramienta y luego usa las reglas de chapa (Sheet Metal) del programa.

## 5. Aprende de la pieza real

Si puedes, observa la pieza antes y después del plegado. Pregunta por qué se eligió una herramienta o un orden concreto. Ese conocimiento completa lo que aprendiste en el programa CAD.

## Conclusión práctica

Un buen diseño responde a dos preguntas: ¿cumple la pieza su función? y ¿puede la fábrica fabricarla con esta geometría? Esa es la esencia del DFM, es decir, el diseño para la fabricación (Design for Manufacturing).

El modelo en la pantalla no conoce el espesor del punzón ni la recuperación del metal; nosotros sí. Envíanos el archivo de la pieza o su plano y el tipo de metal, y lo revisamos con ojo de fábrica antes de fabricar, para que la pieza real llegue igual a como la tienes en mente. Conoce el servicio de [plegado de metales con plegadoras CNC](https://www.msaddi.com/es/services/cnc-bending).
