$(document).ready(function() {
    $(function () {
    var flame = $("#flame");
    var txt = $("h1");
    flame.on({
        click: function () {
        flame.removeClass("burn").addClass("puff");
        $(".smoke").each(function () {
            $(this).addClass("puff-bubble");
        });
        $("#glow").remove();
        txt.hide().html("¡Feliz cumpleaños,loquito!Deseo que tu día sea tan alegre y especial como tú. Gracias por ser un amigo tan único y positivo, siempre irradiando esa buena energía que nos contagia a todos. Tu alegría y gran corazón son cualidades que admiro muchísimo y que hacen de ti una persona excepcional.Que este nuevo año de vida venga lleno de bendiciones, éxitos y momentos inolvidables.¡Un fuerte abrazo!").delay(750).fadeIn(300);
        $("#candle").animate(
            {
            opacity: ".5"
            },
            100
        
        );
        }
    });
});});
txt.append("<br><br>"); // Opcional: salto de línea
txt.append("<img src= 'https://drive.google.com/file/d/1Cp9HxissB5slXCVEiPeCvUVx2l6H1CRx/view?usp=sharing' alt='Imagen de celebración 1' style='width:150px; height:auto; margin: 10px;'>");
txt.append("<img src='https://drive.google.com/file/d/1s7a1CmCVg6czS_xIlaRHy6duJVNpL8Hy/view?usp=sharing' alt='Imagen de celebración 2' style='width:150px; height:auto; margin: 10px;'>");