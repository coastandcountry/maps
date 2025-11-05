var wms_layers = [];

var lyr_Sentinel220251011_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Sentinel-2 2025-10-11<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Sentinel220251011_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [16486334.990000, -2564262.420000, 16512043.880000, -2540131.550000]
        })
    });
var format_VulcanSouthMLML700073_1 = new ol.format.GeoJSON();
var features_VulcanSouthMLML700073_1 = format_VulcanSouthMLML700073_1.readFeatures(json_VulcanSouthMLML700073_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VulcanSouthMLML700073_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VulcanSouthMLML700073_1.addFeatures(features_VulcanSouthMLML700073_1);
var lyr_VulcanSouthMLML700073_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VulcanSouthMLML700073_1, 
                style: style_VulcanSouthMLML700073_1,
                popuplayertitle: 'Vulcan South ML - ML700073',
                interactive: false,
                title: '<img src="styles/legend/VulcanSouthMLML700073_1.png" /> Vulcan South ML - ML700073'
            });
var format_Australianbustard_2 = new ol.format.GeoJSON();
var features_Australianbustard_2 = format_Australianbustard_2.readFeatures(json_Australianbustard_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Australianbustard_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Australianbustard_2.addFeatures(features_Australianbustard_2);
var lyr_Australianbustard_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Australianbustard_2, 
                style: style_Australianbustard_2,
                popuplayertitle: 'Australian bustard ',
                interactive: true,
                title: '<img src="styles/legend/Australianbustard_2.png" /> Australian bustard '
            });
var format_easterngreykangaroo_3 = new ol.format.GeoJSON();
var features_easterngreykangaroo_3 = format_easterngreykangaroo_3.readFeatures(json_easterngreykangaroo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_easterngreykangaroo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_easterngreykangaroo_3.addFeatures(features_easterngreykangaroo_3);
var lyr_easterngreykangaroo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_easterngreykangaroo_3, 
                style: style_easterngreykangaroo_3,
                popuplayertitle: 'eastern grey kangaroo ',
                interactive: true,
                title: '<img src="styles/legend/easterngreykangaroo_3.png" /> eastern grey kangaroo '
            });
var format_greaterglider_4 = new ol.format.GeoJSON();
var features_greaterglider_4 = format_greaterglider_4.readFeatures(json_greaterglider_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_greaterglider_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_greaterglider_4.addFeatures(features_greaterglider_4);
var lyr_greaterglider_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_greaterglider_4, 
                style: style_greaterglider_4,
                popuplayertitle: 'greater glider ',
                interactive: true,
                title: '<img src="styles/legend/greaterglider_4.png" /> greater glider '
            });
var format_koala_5 = new ol.format.GeoJSON();
var features_koala_5 = format_koala_5.readFeatures(json_koala_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_koala_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_koala_5.addFeatures(features_koala_5);
var lyr_koala_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_koala_5, 
                style: style_koala_5,
                popuplayertitle: 'koala ',
                interactive: true,
                title: '<img src="styles/legend/koala_5.png" /> koala '
            });
var format_littleredflyingfox_6 = new ol.format.GeoJSON();
var features_littleredflyingfox_6 = format_littleredflyingfox_6.readFeatures(json_littleredflyingfox_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_littleredflyingfox_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_littleredflyingfox_6.addFeatures(features_littleredflyingfox_6);
var lyr_littleredflyingfox_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_littleredflyingfox_6, 
                style: style_littleredflyingfox_6,
                popuplayertitle: 'little red flying-fox ',
                interactive: true,
                title: '<img src="styles/legend/littleredflyingfox_6.png" /> little red flying-fox '
            });
var format_OtherFeraldogs_7 = new ol.format.GeoJSON();
var features_OtherFeraldogs_7 = format_OtherFeraldogs_7.readFeatures(json_OtherFeraldogs_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OtherFeraldogs_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OtherFeraldogs_7.addFeatures(features_OtherFeraldogs_7);
var lyr_OtherFeraldogs_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OtherFeraldogs_7, 
                style: style_OtherFeraldogs_7,
                popuplayertitle: 'Other Feraldogs ',
                interactive: true,
                title: '<img src="styles/legend/OtherFeraldogs_7.png" /> Other Feraldogs '
            });
var format_spinyknobtailedgecko_8 = new ol.format.GeoJSON();
var features_spinyknobtailedgecko_8 = format_spinyknobtailedgecko_8.readFeatures(json_spinyknobtailedgecko_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_spinyknobtailedgecko_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_spinyknobtailedgecko_8.addFeatures(features_spinyknobtailedgecko_8);
var lyr_spinyknobtailedgecko_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_spinyknobtailedgecko_8, 
                style: style_spinyknobtailedgecko_8,
                popuplayertitle: 'spiny knob-tailed gecko ',
                interactive: true,
                title: '<img src="styles/legend/spinyknobtailedgecko_8.png" /> spiny knob-tailed gecko '
            });
var format_squatterpigeon_9 = new ol.format.GeoJSON();
var features_squatterpigeon_9 = format_squatterpigeon_9.readFeatures(json_squatterpigeon_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_squatterpigeon_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_squatterpigeon_9.addFeatures(features_squatterpigeon_9);
var lyr_squatterpigeon_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_squatterpigeon_9, 
                style: style_squatterpigeon_9,
                popuplayertitle: 'squatter pigeon ',
                interactive: true,
                title: '<img src="styles/legend/squatterpigeon_9.png" /> squatter pigeon '
            });
var format_yellowfacedwhipsnake_10 = new ol.format.GeoJSON();
var features_yellowfacedwhipsnake_10 = format_yellowfacedwhipsnake_10.readFeatures(json_yellowfacedwhipsnake_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_yellowfacedwhipsnake_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_yellowfacedwhipsnake_10.addFeatures(features_yellowfacedwhipsnake_10);
var lyr_yellowfacedwhipsnake_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_yellowfacedwhipsnake_10, 
                style: style_yellowfacedwhipsnake_10,
                popuplayertitle: 'yellow-faced whipsnake ',
                interactive: true,
                title: '<img src="styles/legend/yellowfacedwhipsnake_10.png" /> yellow-faced whipsnake '
            });
var group_AnimalSurveysperCommonVitrinite = new ol.layer.Group({
                                layers: [lyr_Australianbustard_2,lyr_easterngreykangaroo_3,lyr_greaterglider_4,lyr_koala_5,lyr_littleredflyingfox_6,lyr_OtherFeraldogs_7,lyr_spinyknobtailedgecko_8,lyr_squatterpigeon_9,lyr_yellowfacedwhipsnake_10,],
                                fold: 'open',
                                title: 'Animal Surveys per Common - Vitrinite'});
var group_AnimalSurveysVitrinite = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Animal Surveys - Vitrinite'});
var group_ExplorationLines = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Exploration Lines'});
var group_Koala = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Koala'});
var group_DirectionsNotice = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Directions Notice'});
var group_BSPandREextractKoalaandEndangered = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'BSP and RE extract - Koala and Endangered'});
var group_AOI = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AOI'});
var group_Goodinputs = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Good inputs'});
var group_ExLines = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Ex Lines'});
var group_VulcanExplorationLines = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Vulcan Exploration Lines'});
var group_CompanyData = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Company Data'});
var group_Georeference = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Georeference'});
var group_CadastreIsaac20230821 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cadastre Isaac - 2023-08-21'});
var group_20240806QGMLEPCMDL = new ol.layer.Group({
                                layers: [lyr_VulcanSouthMLML700073_1,],
                                fold: 'open',
                                title: '2024-08-06 QG ML EPC MDL'});
var group_SatelliteOptical = new ol.layer.Group({
                                layers: [lyr_Sentinel220251011_0,],
                                fold: 'open',
                                title: 'Satellite Optical'});

lyr_Sentinel220251011_0.setVisible(true);lyr_VulcanSouthMLML700073_1.setVisible(true);lyr_Australianbustard_2.setVisible(false);lyr_easterngreykangaroo_3.setVisible(false);lyr_greaterglider_4.setVisible(false);lyr_koala_5.setVisible(true);lyr_littleredflyingfox_6.setVisible(false);lyr_OtherFeraldogs_7.setVisible(false);lyr_spinyknobtailedgecko_8.setVisible(false);lyr_squatterpigeon_9.setVisible(false);lyr_yellowfacedwhipsnake_10.setVisible(false);
var layersList = [group_SatelliteOptical,group_20240806QGMLEPCMDL,group_AnimalSurveysperCommonVitrinite];
lyr_VulcanSouthMLML700073_1.set('fieldAliases', {'PERMITID': 'PERMITID', 'DISPLAYNAM': 'DISPLAYNAM', 'PERMITNAME': 'PERMITNAME', 'PERMITTYPE': 'PERMITTYPE', 'PERMITNUMB': 'PERMITNUMB', 'PERMITTY_1': 'PERMITTY_1', 'PERMITTY_2': 'PERMITTY_2', 'PERMITSTAT': 'PERMITSTAT', 'PERMITST_1': 'PERMITST_1', 'PERMITST_2': 'PERMITST_2', 'PERMITMINE': 'PERMITMINE', 'PERMITPURP': 'PERMITPURP', 'LODGEDATE': 'LODGEDATE', 'APPROVEDAT': 'APPROVEDAT', 'EXPIRYDATE': 'EXPIRYDATE', 'NONCURRENT': 'NONCURRENT', 'AUTHORISED': 'AUTHORISED', 'AUTHORIS_1': 'AUTHORIS_1', 'NATIVETITL': 'NATIVETITL', 'DIVISION': 'DIVISION', 'CATEGORY': 'CATEGORY', 'SHAPEAREA': 'SHAPEAREA', 'SHAPEAREAH': 'SHAPEAREAH', 'AREA_SUBBL': 'AREA_SUBBL', 'PERMITSUBT': 'PERMITSUBT', 'PERMITSU_1': 'PERMITSU_1', 'PREVIOUSPE': 'PREVIOUSPE', 'shape_Leng': 'shape_Leng', 'shape_Area': 'shape_Area', });
lyr_Australianbustard_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_easterngreykangaroo_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_greaterglider_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_koala_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_littleredflyingfox_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_OtherFeraldogs_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_spinyknobtailedgecko_8.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_squatterpigeon_9.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_yellowfacedwhipsnake_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'username': 'username', 'dateCreated': 'dateCreated', 'jobNumber fieldTeamMember fieldTeamM': 'jobNumber fieldTeamMember fieldTeamM', 'emberOther dateObserved': 'emberOther dateObserved', 'commonName speciesUnidentified': 'commonName speciesUnidentified', 'scientificName': 'scientificName', 'classCommonName': 'classCommonName', 'animalCount': 'animalCount', 'observationMethod': 'observationMethod', 'ncaStatus': 'ncaStatus', 'epbcStatus': 'epbcStatus', 'GlobalID': 'GlobalID', 'x': 'x', 'y': 'y', });
lyr_VulcanSouthMLML700073_1.set('fieldImages', {'PERMITID': '', 'DISPLAYNAM': '', 'PERMITNAME': '', 'PERMITTYPE': '', 'PERMITNUMB': '', 'PERMITTY_1': '', 'PERMITTY_2': '', 'PERMITSTAT': '', 'PERMITST_1': '', 'PERMITST_2': '', 'PERMITMINE': '', 'PERMITPURP': '', 'LODGEDATE': '', 'APPROVEDAT': '', 'EXPIRYDATE': '', 'NONCURRENT': '', 'AUTHORISED': '', 'AUTHORIS_1': '', 'NATIVETITL': '', 'DIVISION': '', 'CATEGORY': '', 'SHAPEAREA': '', 'SHAPEAREAH': '', 'AREA_SUBBL': '', 'PERMITSUBT': '', 'PERMITSU_1': '', 'PREVIOUSPE': '', 'shape_Leng': '', 'shape_Area': '', });
lyr_Australianbustard_2.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_easterngreykangaroo_3.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_greaterglider_4.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_koala_5.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_littleredflyingfox_6.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_OtherFeraldogs_7.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_spinyknobtailedgecko_8.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_squatterpigeon_9.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_yellowfacedwhipsnake_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'username': '', 'dateCreated': '', 'jobNumber fieldTeamMember fieldTeamM': '', 'emberOther dateObserved': '', 'commonName speciesUnidentified': '', 'scientificName': '', 'classCommonName': '', 'animalCount': '', 'observationMethod': '', 'ncaStatus': '', 'epbcStatus': '', 'GlobalID': '', 'x': '', 'y': '', });
lyr_VulcanSouthMLML700073_1.set('fieldLabels', {'PERMITID': 'no label', 'DISPLAYNAM': 'no label', 'PERMITNAME': 'no label', 'PERMITTYPE': 'no label', 'PERMITNUMB': 'no label', 'PERMITTY_1': 'no label', 'PERMITTY_2': 'no label', 'PERMITSTAT': 'no label', 'PERMITST_1': 'no label', 'PERMITST_2': 'no label', 'PERMITMINE': 'no label', 'PERMITPURP': 'no label', 'LODGEDATE': 'no label', 'APPROVEDAT': 'no label', 'EXPIRYDATE': 'no label', 'NONCURRENT': 'no label', 'AUTHORISED': 'no label', 'AUTHORIS_1': 'no label', 'NATIVETITL': 'no label', 'DIVISION': 'no label', 'CATEGORY': 'no label', 'SHAPEAREA': 'no label', 'SHAPEAREAH': 'no label', 'AREA_SUBBL': 'no label', 'PERMITSUBT': 'no label', 'PERMITSU_1': 'no label', 'PREVIOUSPE': 'no label', 'shape_Leng': 'no label', 'shape_Area': 'no label', });
lyr_Australianbustard_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_easterngreykangaroo_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_greaterglider_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_koala_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_littleredflyingfox_6.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_OtherFeraldogs_7.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_spinyknobtailedgecko_8.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_squatterpigeon_9.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_yellowfacedwhipsnake_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'username': 'no label', 'dateCreated': 'no label', 'jobNumber fieldTeamMember fieldTeamM': 'no label', 'emberOther dateObserved': 'no label', 'commonName speciesUnidentified': 'no label', 'scientificName': 'no label', 'classCommonName': 'no label', 'animalCount': 'no label', 'observationMethod': 'no label', 'ncaStatus': 'no label', 'epbcStatus': 'no label', 'GlobalID': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_yellowfacedwhipsnake_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});