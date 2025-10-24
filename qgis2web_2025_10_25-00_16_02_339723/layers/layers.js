var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_Palakkad_1 = new ol.format.GeoJSON();
var features_Palakkad_1 = format_Palakkad_1.readFeatures(json_Palakkad_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Palakkad_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Palakkad_1.addFeatures(features_Palakkad_1);
var lyr_Palakkad_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Palakkad_1, 
                style: style_Palakkad_1,
                popuplayertitle: 'Palakkad',
                interactive: true,
                title: '<img src="styles/legend/Palakkad_1.png" /> Palakkad'
            });
var format_GEOMORPHOLOGY_2 = new ol.format.GeoJSON();
var features_GEOMORPHOLOGY_2 = format_GEOMORPHOLOGY_2.readFeatures(json_GEOMORPHOLOGY_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GEOMORPHOLOGY_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GEOMORPHOLOGY_2.addFeatures(features_GEOMORPHOLOGY_2);
var lyr_GEOMORPHOLOGY_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GEOMORPHOLOGY_2, 
                style: style_GEOMORPHOLOGY_2,
                popuplayertitle: 'GEOMORPHOLOGY',
                interactive: true,
    title: 'GEOMORPHOLOGY<br />\
    <img src="styles/legend/GEOMORPHOLOGY_2_0.png" /> Lower Plateau (Lateritic) - Dissected<br />\
    <img src="styles/legend/GEOMORPHOLOGY_2_1.png" /> Piedmont Zone<br />\
    <img src="styles/legend/GEOMORPHOLOGY_2_2.png" /> Valley Fill<br />\
    <img src="styles/legend/GEOMORPHOLOGY_2_3.png" /> Water Body<br />\
    <img src="styles/legend/GEOMORPHOLOGY_2_4.png" /> <br />' });
var format_Clipped_3 = new ol.format.GeoJSON();
var features_Clipped_3 = format_Clipped_3.readFeatures(json_Clipped_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped_3.addFeatures(features_Clipped_3);
var lyr_Clipped_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped_3, 
                style: style_Clipped_3,
                popuplayertitle: 'Clipped',
                interactive: true,
    title: 'Clipped<br />\
    <img src="styles/legend/Clipped_3_0.png" /> DISTRICT ROAD<br />\
    <img src="styles/legend/Clipped_3_1.png" /> NATIONAL HIGHWAY<br />\
    <img src="styles/legend/Clipped_3_2.png" /> STATE HIGHWAY<br />\
    <img src="styles/legend/Clipped_3_3.png" /> VILLAGE ROAD<br />\
    <img src="styles/legend/Clipped_3_4.png" /> <br />' });
var format_DRAINAGE_4 = new ol.format.GeoJSON();
var features_DRAINAGE_4 = format_DRAINAGE_4.readFeatures(json_DRAINAGE_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DRAINAGE_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DRAINAGE_4.addFeatures(features_DRAINAGE_4);
var lyr_DRAINAGE_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DRAINAGE_4, 
                style: style_DRAINAGE_4,
                popuplayertitle: 'DRAINAGE',
                interactive: true,
    title: 'DRAINAGE<br />\
    <img src="styles/legend/DRAINAGE_4_0.png" /> 0<br />\
    <img src="styles/legend/DRAINAGE_4_1.png" /> 1<br />\
    <img src="styles/legend/DRAINAGE_4_2.png" /> 2<br />\
    <img src="styles/legend/DRAINAGE_4_3.png" /> <br />' });

lyr_GoogleTerrain_0.setVisible(true);lyr_Palakkad_1.setVisible(true);lyr_GEOMORPHOLOGY_2.setVisible(true);lyr_Clipped_3.setVisible(true);lyr_DRAINAGE_4.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_Palakkad_1,lyr_GEOMORPHOLOGY_2,lyr_Clipped_3,lyr_DRAINAGE_4];
lyr_Palakkad_1.set('fieldAliases', {'admin_leve': 'admin_leve', 'boundary': 'boundary', 'local_auth': 'local_auth', 'name': 'name', 'name_ml': 'name_ml', 'type': 'type', 'wikidata': 'wikidata', });
lyr_GEOMORPHOLOGY_2.set('fieldAliases', {'NAME': 'NAME', 'TYPE1': 'TYPE1', 'TYPE2': 'TYPE2', });
lyr_Clipped_3.set('fieldAliases', {'NAME': 'NAME', 'Length': 'Length', });
lyr_DRAINAGE_4.set('fieldAliases', {'ORDER1': 'ORDER1', });
lyr_Palakkad_1.set('fieldImages', {'admin_leve': '', 'boundary': 'TextEdit', 'local_auth': '', 'name': 'TextEdit', 'name_ml': '', 'type': 'TextEdit', 'wikidata': 'TextEdit', });
lyr_GEOMORPHOLOGY_2.set('fieldImages', {'NAME': 'TextEdit', 'TYPE1': 'TextEdit', 'TYPE2': 'TextEdit', });
lyr_Clipped_3.set('fieldImages', {'NAME': 'TextEdit', 'Length': 'TextEdit', });
lyr_DRAINAGE_4.set('fieldImages', {'ORDER1': 'Range', });
lyr_Palakkad_1.set('fieldLabels', {'admin_leve': 'no label', 'boundary': 'no label', 'local_auth': 'no label', 'name': 'no label', 'name_ml': 'no label', 'type': 'no label', 'wikidata': 'no label', });
lyr_GEOMORPHOLOGY_2.set('fieldLabels', {'NAME': 'inline label - always visible', 'TYPE1': 'no label', 'TYPE2': 'no label', });
lyr_Clipped_3.set('fieldLabels', {'NAME': 'inline label - always visible', 'Length': 'no label', });
lyr_DRAINAGE_4.set('fieldLabels', {'ORDER1': 'inline label - always visible', });
lyr_DRAINAGE_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});