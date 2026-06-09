var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Mapadediametrobasalencm_1 = new ol.format.GeoJSON();
var features_Mapadediametrobasalencm_1 = format_Mapadediametrobasalencm_1.readFeatures(json_Mapadediametrobasalencm_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadediametrobasalencm_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadediametrobasalencm_1.addFeatures(features_Mapadediametrobasalencm_1);
var lyr_Mapadediametrobasalencm_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadediametrobasalencm_1, 
                style: style_Mapadediametrobasalencm_1,
                popuplayertitle: 'Mapa de diametro basal (en cm)',
                interactive: true,
    title: 'Mapa de diametro basal (en cm)<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_0.png" /> 4.5 - 15<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_1.png" /> 15 - 19<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_2.png" /> 19 - 23<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_3.png" /> 23 - 26<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_4.png" /> 26 - 30.2<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_5.png" /> 30.2 - 35<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_6.png" /> 35 - 42.6<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_7.png" /> 42.6 - 48<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_8.png" /> 48 - 71.3<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_9.png" /> 71.3 - 141.4<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_10.png" /> 141.4 - 207.3<br />\
    <img src="styles/legend/Mapadediametrobasalencm_1_11.png" /> 207.3 - 543.5<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Mapadediametrobasalencm_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Mapadediametrobasalencm_1];
lyr_Mapadediametrobasalencm_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'layer': 'layer', 'path': 'path', 'DB_centimetros': 'DB_centimetros', });
lyr_Mapadediametrobasalencm_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'layer': '', 'path': '', 'DB_centimetros': '', });
lyr_Mapadediametrobasalencm_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'layer': 'no label', 'path': 'no label', 'DB_centimetros': 'no label', });
lyr_Mapadediametrobasalencm_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});