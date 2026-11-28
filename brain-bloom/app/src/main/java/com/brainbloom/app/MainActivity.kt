package com.brainbloom.app

import android.app.TimePickerDialog
import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import org.json.JSONArray
import org.json.JSONObject

data class StudyWindow(val days: Set<Int>, val start: Int, val end: Int)

private val dayNames = listOf("Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom")
private fun time(minutes: Int) = "%02d:%02d".format(minutes / 60, minutes % 60)

private fun allowed(context: Context): Set<String> = context.getSharedPreferences("allowed_apps", Context.MODE_PRIVATE)
    .getStringSet("packages", emptySet())?.toSet() ?: emptySet()

private fun saveAllowed(context: Context, packages: Set<String>) {
    context.getSharedPreferences("allowed_apps", Context.MODE_PRIVATE).edit()
        .putStringSet("packages", packages.toSet()).apply()
}

private fun load(context: Context): List<StudyWindow> = runCatching {
    val array = JSONArray(context.getSharedPreferences("schedule", Context.MODE_PRIVATE).getString("windows", "[]"))
    (0 until array.length()).map { index ->
        val item = array.getJSONObject(index)
        val days = item.getJSONArray("days")
        StudyWindow((0 until days.length()).map { days.getInt(it) }.toSet(), item.getInt("start"), item.getInt("end"))
    }
}.getOrDefault(emptyList())

private fun save(context: Context, windows: List<StudyWindow>) {
    val array = JSONArray()
    windows.forEach { window ->
        array.put(JSONObject().put("days", JSONArray(window.days.sorted())).put("start", window.start).put("end", window.end))
    }
    context.getSharedPreferences("schedule", Context.MODE_PRIVATE).edit().putString("windows", array.toString()).apply()
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { ScheduleScreen() } }
    }
}

@Composable
private fun ScheduleScreen() {
    val context = LocalContext.current
    var windows by remember { mutableStateOf(load(context)) }
    var days by remember { mutableStateOf(setOf<Int>()) }
    var start by remember { mutableIntStateOf(9 * 60) }
    var end by remember { mutableIntStateOf(10 * 60) }
    var error by remember { mutableStateOf("") }
    var allowedApps by remember { mutableStateOf(allowed(context)) }
    val apps = remember {
        val intent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        context.packageManager.queryIntentActivities(intent, 0)
            .map { it.activityInfo.packageName to it.loadLabel(context.packageManager).toString() }
            .filter { it.first != context.packageName }
            .distinctBy { it.first }
            .sortedBy { it.second.lowercase() }
    }

    Column(Modifier.fillMaxSize().padding(20.dp)) {
        Text("Brain Bloom", style = MaterialTheme.typography.headlineMedium)
        Text("Janelas semanais de estudo")
        Spacer(Modifier.height(16.dp))
        dayNames.forEachIndexed { index, label ->
            Row {
                Checkbox(checked = index in days, onCheckedChange = { checked ->
                    days = if (checked) days + index else days - index
                })
                Text(label, modifier = Modifier.padding(top = 12.dp))
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Button(onClick = { TimePickerDialog(context, { _, hour, minute -> start = hour * 60 + minute }, start / 60, start % 60, true).show() }) { Text("Início ${time(start)}") }
            Button(onClick = { TimePickerDialog(context, { _, hour, minute -> end = hour * 60 + minute }, end / 60, end % 60, true).show() }) { Text("Fim ${time(end)}") }
        }
        if (error.isNotEmpty()) Text(error, color = MaterialTheme.colorScheme.error)
        Button(onClick = {
            if (days.isEmpty() || end <= start) error = "Escolha dias e um horário final após o inicial."
            else {
                windows = windows + StudyWindow(days, start, end)
                save(context, windows)
                days = emptySet()
                error = ""
            }
        }) { Text("Adicionar janela") }
        LazyColumn(Modifier.weight(1f)) {
            items(windows) { window ->
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Text("${window.days.sorted().joinToString { dayNames[it] }}  ${time(window.start)}–${time(window.end)}")
                    TextButton(onClick = { windows = windows - window; save(context, windows) }) { Text("Excluir") }
                }
            }
        }
        Text("Aplicativos permitidos", style = MaterialTheme.typography.titleMedium)
        Text("Selecione os apps que poderão abrir durante o estudo.")
        LazyColumn(Modifier.weight(1f)) {
            items(apps) { (packageName, label) ->
                Row(Modifier.fillMaxWidth()) {
                    Checkbox(checked = packageName in allowedApps, onCheckedChange = { checked ->
                        allowedApps = if (checked) allowedApps + packageName else allowedApps - packageName
                        saveAllowed(context, allowedApps)
                    })
                    Text(label, modifier = Modifier.padding(top = 12.dp))
                }
            }
        }
    }
}
