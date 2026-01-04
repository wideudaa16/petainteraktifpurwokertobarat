ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([12156846.248134, -828321.652565, 12159383.150140, -827011.766387]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Kober_1 = new ol.format.GeoJSON();
var features_Kober_1 = format_Kober_1.readFeatures(json_Kober_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kober_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kober_1.addFeatures(features_Kober_1);
var lyr_Kober_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kober_1, 
                style: style_Kober_1,
                popuplayertitle: 'Kober',
                interactive: true,
                title: '<img src="styles/legend/Kober_1.png" /> Kober'
            });
var format_bangunan_2 = new ol.format.GeoJSON();
var features_bangunan_2 = format_bangunan_2.readFeatures(json_bangunan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_2.addFeatures(features_bangunan_2);
var lyr_bangunan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_2, 
                style: style_bangunan_2,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_2.png" /> bangunan'
            });
var format_Jalan_3 = new ol.format.GeoJSON();
var features_Jalan_3 = format_Jalan_3.readFeatures(json_Jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_3.addFeatures(features_Jalan_3);
var lyr_Jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_3, 
                style: style_Jalan_3,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_3.png" /> Jalan'
            });
var format_RelKeretaApi_4 = new ol.format.GeoJSON();
var features_RelKeretaApi_4 = format_RelKeretaApi_4.readFeatures(json_RelKeretaApi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RelKeretaApi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RelKeretaApi_4.addFeatures(features_RelKeretaApi_4);
var lyr_RelKeretaApi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RelKeretaApi_4, 
                style: style_RelKeretaApi_4,
                popuplayertitle: 'Rel Kereta Api',
                interactive: true,
                title: '<img src="styles/legend/RelKeretaApi_4.png" /> Rel Kereta Api'
            });
var format_Sungai_5 = new ol.format.GeoJSON();
var features_Sungai_5 = format_Sungai_5.readFeatures(json_Sungai_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_5.addFeatures(features_Sungai_5);
var lyr_Sungai_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_5, 
                style: style_Sungai_5,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_5.png" /> Sungai'
            });
var format_Pendidikan_6 = new ol.format.GeoJSON();
var features_Pendidikan_6 = format_Pendidikan_6.readFeatures(json_Pendidikan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_6.addFeatures(features_Pendidikan_6);
var lyr_Pendidikan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_6, 
                style: style_Pendidikan_6,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_6.png" /> Pendidikan'
            });
var format_Lapangan_7 = new ol.format.GeoJSON();
var features_Lapangan_7 = format_Lapangan_7.readFeatures(json_Lapangan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lapangan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lapangan_7.addFeatures(features_Lapangan_7);
var lyr_Lapangan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lapangan_7, 
                style: style_Lapangan_7,
                popuplayertitle: 'Lapangan',
                interactive: true,
                title: '<img src="styles/legend/Lapangan_7.png" /> Lapangan'
            });
var format_FasilitasKesehatan_8 = new ol.format.GeoJSON();
var features_FasilitasKesehatan_8 = format_FasilitasKesehatan_8.readFeatures(json_FasilitasKesehatan_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FasilitasKesehatan_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FasilitasKesehatan_8.addFeatures(features_FasilitasKesehatan_8);
var lyr_FasilitasKesehatan_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FasilitasKesehatan_8, 
                style: style_FasilitasKesehatan_8,
                popuplayertitle: 'Fasilitas Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/FasilitasKesehatan_8.png" /> Fasilitas Kesehatan'
            });
var format_KantorPemerintahan_9 = new ol.format.GeoJSON();
var features_KantorPemerintahan_9 = format_KantorPemerintahan_9.readFeatures(json_KantorPemerintahan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KantorPemerintahan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KantorPemerintahan_9.addFeatures(features_KantorPemerintahan_9);
var lyr_KantorPemerintahan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KantorPemerintahan_9, 
                style: style_KantorPemerintahan_9,
                popuplayertitle: 'Kantor Pemerintahan',
                interactive: true,
                title: '<img src="styles/legend/KantorPemerintahan_9.png" /> Kantor Pemerintahan'
            });
var group_Line = new ol.layer.Group({
                                layers: [lyr_Jalan_3,lyr_RelKeretaApi_4,lyr_Sungai_5,lyr_Pendidikan_6,],
                                fold: 'open',
                                title: 'Line'});
var group_Polygon = new ol.layer.Group({
                                layers: [lyr_Kober_1,lyr_bangunan_2,],
                                fold: 'open',
                                title: 'Polygon'});

lyr_GoogleMaps_0.setVisible(true);lyr_Kober_1.setVisible(true);lyr_bangunan_2.setVisible(true);lyr_Jalan_3.setVisible(true);lyr_RelKeretaApi_4.setVisible(true);lyr_Sungai_5.setVisible(true);lyr_Pendidikan_6.setVisible(true);lyr_Lapangan_7.setVisible(true);lyr_FasilitasKesehatan_8.setVisible(true);lyr_KantorPemerintahan_9.setVisible(true);
var layersList = [lyr_GoogleMaps_0,group_Polygon,group_Line,lyr_Lapangan_7,lyr_FasilitasKesehatan_8,lyr_KantorPemerintahan_9];
lyr_Kober_1.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'Nama Objek', });
lyr_bangunan_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'building': 'building', 'access_roo': 'access_roo', 'roof_mater': 'roof_mater', 'addr_house': 'addr_house', 'building_m': 'building_m', 'addr_stree': 'addr_stree', });
lyr_Jalan_3.set('fieldAliases', {'fid': 'fid', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_RelKeretaApi_4.set('fieldAliases', {'fid': 'fid', 'FCODE': 'FCODE', 'TIPREL': 'TIPREL', 'JMLREL': 'JMLREL', 'KMXREL': 'KMXREL', 'KLSREL': 'KLSREL', 'REMARK': 'REMARK', 'NAMOBJ': 'NAMOBJ', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Sungai_5.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'TIPSNG': 'TIPSNG', 'KLSSNG': 'KLSSNG', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'NAMWS': 'NAMWS', 'NAMDAS': 'NAMDAS', 'STATUS': 'STATUS', 'WMAX': 'WMAX', 'DBTMAX': 'DBTMAX', 'SLPRT': 'SLPRT', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Pendidikan_6.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Lapangan_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_FasilitasKesehatan_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_KantorPemerintahan_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Kober_1.set('fieldImages', {'fid': 'TextEdit', 'NAMOBJ': 'TextEdit', });
lyr_bangunan_2.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'name': 'TextEdit', 'building': 'TextEdit', 'access_roo': 'TextEdit', 'roof_mater': 'TextEdit', 'addr_house': 'TextEdit', 'building_m': 'TextEdit', 'addr_stree': 'TextEdit', });
lyr_Jalan_3.set('fieldImages', {'fid': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_RelKeretaApi_4.set('fieldImages', {'fid': 'TextEdit', 'FCODE': 'TextEdit', 'TIPREL': 'TextEdit', 'JMLREL': 'TextEdit', 'KMXREL': 'TextEdit', 'KLSREL': 'TextEdit', 'REMARK': 'TextEdit', 'NAMOBJ': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Sungai_5.set('fieldImages', {'fid': 'TextEdit', 'NAMOBJ': 'TextEdit', 'TIPSNG': 'TextEdit', 'KLSSNG': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'NAMWS': 'TextEdit', 'NAMDAS': 'TextEdit', 'STATUS': 'TextEdit', 'WMAX': 'TextEdit', 'DBTMAX': 'TextEdit', 'SLPRT': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Pendidikan_6.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Lapangan_7.set('fieldImages', {'id': '', 'Nama': '', });
lyr_FasilitasKesehatan_8.set('fieldImages', {'id': '', 'Nama': '', });
lyr_KantorPemerintahan_9.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Kober_1.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'inline label - always visible', });
lyr_bangunan_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'building': 'no label', 'access_roo': 'no label', 'roof_mater': 'no label', 'addr_house': 'no label', 'building_m': 'no label', 'addr_stree': 'no label', });
lyr_Jalan_3.set('fieldLabels', {'fid': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_RelKeretaApi_4.set('fieldLabels', {'fid': 'no label', 'FCODE': 'no label', 'TIPREL': 'no label', 'JMLREL': 'no label', 'KMXREL': 'no label', 'KLSREL': 'no label', 'REMARK': 'no label', 'NAMOBJ': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Sungai_5.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'TIPSNG': 'no label', 'KLSSNG': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'NAMWS': 'no label', 'NAMDAS': 'no label', 'STATUS': 'no label', 'WMAX': 'no label', 'DBTMAX': 'no label', 'SLPRT': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Pendidikan_6.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Lapangan_7.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_FasilitasKesehatan_8.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_KantorPemerintahan_9.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - always visible', });
lyr_KantorPemerintahan_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});