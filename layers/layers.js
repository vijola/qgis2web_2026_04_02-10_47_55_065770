var wms_layers = [];


        var lyr_Googlesatelit_0 = new ol.layer.Tile({
            'title': 'Google satelit',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_belapodlagaclip_1 = new ol.format.GeoJSON();
var features_belapodlagaclip_1 = format_belapodlagaclip_1.readFeatures(json_belapodlagaclip_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_belapodlagaclip_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_belapodlagaclip_1.addFeatures(features_belapodlagaclip_1);
var lyr_belapodlagaclip_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_belapodlagaclip_1, 
                style: style_belapodlagaclip_1,
                popuplayertitle: 'bela podlaga clip',
                interactive: false,
                title: '<img src="styles/legend/belapodlagaclip_1.png" /> bela podlaga clip'
            });
var format_KN_PARCELE_2 = new ol.format.GeoJSON();
var features_KN_PARCELE_2 = format_KN_PARCELE_2.readFeatures(json_KN_PARCELE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KN_PARCELE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KN_PARCELE_2.addFeatures(features_KN_PARCELE_2);
var lyr_KN_PARCELE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KN_PARCELE_2, 
                style: style_KN_PARCELE_2,
                popuplayertitle: 'KN_PARCELE',
                interactive: true,
                title: '<img src="styles/legend/KN_PARCELE_2.png" /> KN_PARCELE'
            });
var format_Medvode_parcele_v_lasti_obcine_3 = new ol.format.GeoJSON();
var features_Medvode_parcele_v_lasti_obcine_3 = format_Medvode_parcele_v_lasti_obcine_3.readFeatures(json_Medvode_parcele_v_lasti_obcine_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Medvode_parcele_v_lasti_obcine_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Medvode_parcele_v_lasti_obcine_3.addFeatures(features_Medvode_parcele_v_lasti_obcine_3);
var lyr_Medvode_parcele_v_lasti_obcine_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Medvode_parcele_v_lasti_obcine_3, 
                style: style_Medvode_parcele_v_lasti_obcine_3,
                popuplayertitle: 'Medvode_parcele_v_lasti_obcine',
                interactive: false,
                title: '<img src="styles/legend/Medvode_parcele_v_lasti_obcine_3.png" /> Medvode_parcele_v_lasti_obcine'
            });
var format_activity_22205625763routes_4 = new ol.format.GeoJSON();
var features_activity_22205625763routes_4 = format_activity_22205625763routes_4.readFeatures(json_activity_22205625763routes_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_activity_22205625763routes_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_activity_22205625763routes_4.addFeatures(features_activity_22205625763routes_4);
var lyr_activity_22205625763routes_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_activity_22205625763routes_4, 
                style: style_activity_22205625763routes_4,
                popuplayertitle: 'activity_22205625763 — routes',
                interactive: false,
                title: '<img src="styles/legend/activity_22205625763routes_4.png" /> activity_22205625763 — routes'
            });
var format_activity_22205625763tracks_5 = new ol.format.GeoJSON();
var features_activity_22205625763tracks_5 = format_activity_22205625763tracks_5.readFeatures(json_activity_22205625763tracks_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_activity_22205625763tracks_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_activity_22205625763tracks_5.addFeatures(features_activity_22205625763tracks_5);
var lyr_activity_22205625763tracks_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_activity_22205625763tracks_5, 
                style: style_activity_22205625763tracks_5,
                popuplayertitle: 'activity_22205625763 — tracks',
                interactive: false,
                title: '<img src="styles/legend/activity_22205625763tracks_5.png" /> activity_22205625763 — tracks'
            });
var format_activity_22205625763route_points_6 = new ol.format.GeoJSON();
var features_activity_22205625763route_points_6 = format_activity_22205625763route_points_6.readFeatures(json_activity_22205625763route_points_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_activity_22205625763route_points_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_activity_22205625763route_points_6.addFeatures(features_activity_22205625763route_points_6);
var lyr_activity_22205625763route_points_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_activity_22205625763route_points_6, 
                style: style_activity_22205625763route_points_6,
                popuplayertitle: 'activity_22205625763 — route_points',
                interactive: false,
                title: '<img src="styles/legend/activity_22205625763route_points_6.png" /> activity_22205625763 — route_points'
            });
var format_activity_22205625763track_points_7 = new ol.format.GeoJSON();
var features_activity_22205625763track_points_7 = format_activity_22205625763track_points_7.readFeatures(json_activity_22205625763track_points_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_activity_22205625763track_points_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_activity_22205625763track_points_7.addFeatures(features_activity_22205625763track_points_7);
var lyr_activity_22205625763track_points_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_activity_22205625763track_points_7, 
                style: style_activity_22205625763track_points_7,
                popuplayertitle: 'activity_22205625763 — track_points',
                interactive: true,
                title: '<img src="styles/legend/activity_22205625763track_points_7.png" /> activity_22205625763 — track_points'
            });
var format_activity_22205625763waypoints_8 = new ol.format.GeoJSON();
var features_activity_22205625763waypoints_8 = format_activity_22205625763waypoints_8.readFeatures(json_activity_22205625763waypoints_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_activity_22205625763waypoints_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_activity_22205625763waypoints_8.addFeatures(features_activity_22205625763waypoints_8);
var lyr_activity_22205625763waypoints_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_activity_22205625763waypoints_8, 
                style: style_activity_22205625763waypoints_8,
                popuplayertitle: 'activity_22205625763 — waypoints',
                interactive: false,
                title: '<img src="styles/legend/activity_22205625763waypoints_8.png" /> activity_22205625763 — waypoints'
            });
var group_ortofoto = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ortofoto'});

lyr_Googlesatelit_0.setVisible(true);lyr_belapodlagaclip_1.setVisible(true);lyr_KN_PARCELE_2.setVisible(true);lyr_Medvode_parcele_v_lasti_obcine_3.setVisible(true);lyr_activity_22205625763routes_4.setVisible(true);lyr_activity_22205625763tracks_5.setVisible(true);lyr_activity_22205625763route_points_6.setVisible(true);lyr_activity_22205625763track_points_7.setVisible(true);lyr_activity_22205625763waypoints_8.setVisible(true);
var layersList = [lyr_Googlesatelit_0,lyr_belapodlagaclip_1,lyr_KN_PARCELE_2,lyr_Medvode_parcele_v_lasti_obcine_3,lyr_activity_22205625763routes_4,lyr_activity_22205625763tracks_5,lyr_activity_22205625763route_points_6,lyr_activity_22205625763track_points_7,lyr_activity_22205625763waypoints_8];
lyr_belapodlagaclip_1.set('fieldAliases', {'id': 'id', });
lyr_KN_PARCELE_2.set('fieldAliases', {'BONITETA': 'BONITETA', 'DATUM_SYS': 'DATUM_SYS', 'DOLOCITEV_P': 'DOLOCITEV_P', 'EID_PARCELA': 'EID_PARCELA', 'E_CEN': 'E_CEN', 'FEATUREID': 'FEATUREID', 'IMPORT_OB_I': 'IMPORT_OB_I', 'KO_ID': 'KO_ID', 'KO_IME': 'KO_IME', 'MAX_KATEGOR': 'MAX_KATEGOR', 'N_CEN': 'N_CEN', 'OB_PRIME_NU': 'OB_PRIME_NU', 'PC_MID': 'PC_MID', 'POVRSINA': 'POVRSINA', 'RPE_OBCINE_': 'RPE_OBCINE_', 'STEVILO_LAS': 'STEVILO_LAS', 'ST_PARCELE': 'ST_PARCELE', 'UPRAVNI_STA': 'UPRAVNI_STA', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldAliases', {'_uid_': '_uid_', 'gid': 'gid', '_mid_pa': '_mid_pa', '_mid_pl': '_mid_pl', '_mid_ob': '_mid_ob', 'sifra_ko': 'sifra_ko', 'parcela': 'parcela', 'povrsina': 'povrsina', 'namenske_r': 'namenske_r', 'dejanske_r': 'dejanske_r', 'bonitete': 'bonitete', 'vrednost': 'vrednost', 'vrednost_e': 'vrednost_e', 'lastniki': 'lastniki', 'datum': 'datum', });
lyr_activity_22205625763routes_4.set('fieldAliases', {'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', });
lyr_activity_22205625763tracks_5.set('fieldAliases', {'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', });
lyr_activity_22205625763route_points_6.set('fieldAliases', {'route_fid': 'route_fid', 'route_point_id': 'route_point_id', 'ele': 'ele', 'time': 'time', 'magvar': 'magvar', 'geoidheight': 'geoidheight', 'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'sym': 'sym', 'type': 'type', 'fix': 'fix', 'sat': 'sat', 'hdop': 'hdop', 'vdop': 'vdop', 'pdop': 'pdop', 'ageofdgpsdata': 'ageofdgpsdata', 'dgpsid': 'dgpsid', });
lyr_activity_22205625763track_points_7.set('fieldAliases', {'track_fid': 'track_fid', 'track_seg_id': 'track_seg_id', 'track_seg_point_id': 'track_seg_point_id', 'ele': 'ele', 'time': 'time', 'magvar': 'magvar', 'geoidheight': 'geoidheight', 'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'sym': 'sym', 'type': 'type', 'fix': 'fix', 'sat': 'sat', 'hdop': 'hdop', 'vdop': 'vdop', 'pdop': 'pdop', 'ageofdgpsdata': 'ageofdgpsdata', 'dgpsid': 'dgpsid', });
lyr_activity_22205625763waypoints_8.set('fieldAliases', {'ele': 'ele', 'time': 'time', 'magvar': 'magvar', 'geoidheight': 'geoidheight', 'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'sym': 'sym', 'type': 'type', 'fix': 'fix', 'sat': 'sat', 'hdop': 'hdop', 'vdop': 'vdop', 'pdop': 'pdop', 'ageofdgpsdata': 'ageofdgpsdata', 'dgpsid': 'dgpsid', });
lyr_belapodlagaclip_1.set('fieldImages', {'id': 'TextEdit', });
lyr_KN_PARCELE_2.set('fieldImages', {'BONITETA': 'TextEdit', 'DATUM_SYS': 'DateTime', 'DOLOCITEV_P': 'TextEdit', 'EID_PARCELA': 'TextEdit', 'E_CEN': 'TextEdit', 'FEATUREID': 'TextEdit', 'IMPORT_OB_I': 'TextEdit', 'KO_ID': 'TextEdit', 'KO_IME': 'TextEdit', 'MAX_KATEGOR': 'TextEdit', 'N_CEN': 'TextEdit', 'OB_PRIME_NU': 'TextEdit', 'PC_MID': 'TextEdit', 'POVRSINA': 'TextEdit', 'RPE_OBCINE_': 'TextEdit', 'STEVILO_LAS': 'TextEdit', 'ST_PARCELE': 'TextEdit', 'UPRAVNI_STA': 'TextEdit', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldImages', {'_uid_': 'TextEdit', 'gid': 'TextEdit', '_mid_pa': 'TextEdit', '_mid_pl': 'TextEdit', '_mid_ob': 'TextEdit', 'sifra_ko': 'TextEdit', 'parcela': 'TextEdit', 'povrsina': 'TextEdit', 'namenske_r': 'TextEdit', 'dejanske_r': 'TextEdit', 'bonitete': 'TextEdit', 'vrednost': 'TextEdit', 'vrednost_e': 'TextEdit', 'lastniki': 'TextEdit', 'datum': 'DateTime', });
lyr_activity_22205625763routes_4.set('fieldImages', {'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'number': '', 'type': '', });
lyr_activity_22205625763tracks_5.set('fieldImages', {'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'number': '', 'type': '', });
lyr_activity_22205625763route_points_6.set('fieldImages', {'route_fid': '', 'route_point_id': '', 'ele': '', 'time': '', 'magvar': '', 'geoidheight': '', 'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'sym': '', 'type': '', 'fix': '', 'sat': '', 'hdop': '', 'vdop': '', 'pdop': '', 'ageofdgpsdata': '', 'dgpsid': '', });
lyr_activity_22205625763track_points_7.set('fieldImages', {'track_fid': '', 'track_seg_id': '', 'track_seg_point_id': '', 'ele': '', 'time': '', 'magvar': '', 'geoidheight': '', 'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'sym': '', 'type': '', 'fix': '', 'sat': '', 'hdop': '', 'vdop': '', 'pdop': '', 'ageofdgpsdata': '', 'dgpsid': '', });
lyr_activity_22205625763waypoints_8.set('fieldImages', {'ele': '', 'time': '', 'magvar': '', 'geoidheight': '', 'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'sym': '', 'type': '', 'fix': '', 'sat': '', 'hdop': '', 'vdop': '', 'pdop': '', 'ageofdgpsdata': '', 'dgpsid': '', });
lyr_belapodlagaclip_1.set('fieldLabels', {'id': 'no label', });
lyr_KN_PARCELE_2.set('fieldLabels', {'BONITETA': 'hidden field', 'DATUM_SYS': 'hidden field', 'DOLOCITEV_P': 'hidden field', 'EID_PARCELA': 'hidden field', 'E_CEN': 'hidden field', 'FEATUREID': 'hidden field', 'IMPORT_OB_I': 'hidden field', 'KO_ID': 'inline label - always visible', 'KO_IME': 'inline label - always visible', 'MAX_KATEGOR': 'hidden field', 'N_CEN': 'hidden field', 'OB_PRIME_NU': 'hidden field', 'PC_MID': 'hidden field', 'POVRSINA': 'inline label - always visible', 'RPE_OBCINE_': 'hidden field', 'STEVILO_LAS': 'hidden field', 'ST_PARCELE': 'inline label - always visible', 'UPRAVNI_STA': 'hidden field', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldLabels', {'_uid_': 'no label', 'gid': 'no label', '_mid_pa': 'no label', '_mid_pl': 'no label', '_mid_ob': 'no label', 'sifra_ko': 'no label', 'parcela': 'no label', 'povrsina': 'no label', 'namenske_r': 'no label', 'dejanske_r': 'no label', 'bonitete': 'no label', 'vrednost': 'no label', 'vrednost_e': 'no label', 'lastniki': 'no label', 'datum': 'no label', });
lyr_activity_22205625763routes_4.set('fieldLabels', {'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', });
lyr_activity_22205625763tracks_5.set('fieldLabels', {'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', });
lyr_activity_22205625763route_points_6.set('fieldLabels', {'route_fid': 'no label', 'route_point_id': 'no label', 'ele': 'no label', 'time': 'no label', 'magvar': 'no label', 'geoidheight': 'no label', 'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'sym': 'no label', 'type': 'no label', 'fix': 'no label', 'sat': 'no label', 'hdop': 'no label', 'vdop': 'no label', 'pdop': 'no label', 'ageofdgpsdata': 'no label', 'dgpsid': 'no label', });
lyr_activity_22205625763track_points_7.set('fieldLabels', {'track_fid': 'no label', 'track_seg_id': 'no label', 'track_seg_point_id': 'no label', 'ele': 'no label', 'time': 'no label', 'magvar': 'no label', 'geoidheight': 'no label', 'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'sym': 'no label', 'type': 'no label', 'fix': 'no label', 'sat': 'no label', 'hdop': 'no label', 'vdop': 'no label', 'pdop': 'no label', 'ageofdgpsdata': 'no label', 'dgpsid': 'no label', });
lyr_activity_22205625763waypoints_8.set('fieldLabels', {'ele': 'no label', 'time': 'no label', 'magvar': 'no label', 'geoidheight': 'no label', 'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'sym': 'no label', 'type': 'no label', 'fix': 'no label', 'sat': 'no label', 'hdop': 'no label', 'vdop': 'no label', 'pdop': 'no label', 'ageofdgpsdata': 'no label', 'dgpsid': 'no label', });
lyr_activity_22205625763waypoints_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});