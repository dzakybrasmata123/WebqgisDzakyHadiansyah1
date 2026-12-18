var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PenggunaanLahanAmpekKotoAgam_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanAmpekKotoAgam_1 = format_PenggunaanLahanAmpekKotoAgam_1.readFeatures(json_PenggunaanLahanAmpekKotoAgam_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanAmpekKotoAgam_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanAmpekKotoAgam_1.addFeatures(features_PenggunaanLahanAmpekKotoAgam_1);
var lyr_PenggunaanLahanAmpekKotoAgam_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanAmpekKotoAgam_1, 
                style: style_PenggunaanLahanAmpekKotoAgam_1,
                popuplayertitle: 'Penggunaan Lahan Ampek Koto Agam',
                interactive: true,
    title: 'Penggunaan Lahan Ampek Koto Agam<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_0.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_1.png" /> Kebun<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_2.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_3.png" /> Pasir<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_4.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_5.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_6.png" /> Sawah Tadah Hujan<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_7.png" /> Semak Belukar<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_8.png" /> Sungai<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKotoAgam_1_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PenggunaanLahanAmpekKotoAgam_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PenggunaanLahanAmpekKotoAgam_1];
lyr_PenggunaanLahanAmpekKotoAgam_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai Cp': 'Nilai Cp', });
lyr_PenggunaanLahanAmpekKotoAgam_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai Cp': 'TextEdit', });
lyr_PenggunaanLahanAmpekKotoAgam_1.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'Tutupan La': 'inline label - always visible', 'Nilai Cp': 'inline label - always visible', });
lyr_PenggunaanLahanAmpekKotoAgam_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});