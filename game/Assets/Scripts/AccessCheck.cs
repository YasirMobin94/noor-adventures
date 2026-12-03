// The Little Dhow: access check.
// This is NOT the game. It is the smallest scene that proves the project
// compiles, builds for Android and runs on a real device: a grey island,
// a figure that walks to where you tap, and a save that survives a restart.
// Everything is created in code, so no scene or prefab has to be authored by hand.
using System.IO;
using UnityEngine;

namespace LittleDhow
{
    public static class Boot
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void Start()
        {
            Application.targetFrameRate = 30;
            new GameObject("AccessCheck").AddComponent<AccessCheck>();
        }
    }

    public sealed class AccessCheck : MonoBehaviour
    {
        const float Speed = 4f;
        Transform child;
        Camera cam;
        Vector3 target;
        int launches;
        float fps;
        string SavePath => Path.Combine(Application.persistentDataPath, "access-check.json");

        [System.Serializable] class SaveData { public int launches; public float x; public float z; }

        void Awake()
        {
            var sun = new GameObject("Sun").AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.transform.rotation = Quaternion.Euler(50f, -30f, 0f);

            Make(PrimitiveType.Plane, "Sea", new Vector3(0f, -0.2f, 0f), new Vector3(20f, 1f, 20f), new Color(0.35f, 0.65f, 0.78f));
            Make(PrimitiveType.Cylinder, "Island", new Vector3(0f, -0.5f, 0f), new Vector3(16f, 0.5f, 16f), new Color(0.86f, 0.78f, 0.58f));
            Make(PrimitiveType.Cube, "Boat", new Vector3(10f, 0.2f, 0f), new Vector3(3f, 0.8f, 1.4f), new Color(0.72f, 0.54f, 0.35f));
            child = Make(PrimitiveType.Capsule, "Child", new Vector3(0f, 1f, 0f), Vector3.one * 0.8f, new Color(0.95f, 0.76f, 0.30f)).transform;

            cam = new GameObject("Camera").AddComponent<Camera>();
            cam.gameObject.tag = "MainCamera";
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0.81f, 0.91f, 0.94f);

            var data = Load();
            launches = data.launches + 1;
            child.position = new Vector3(data.x, 1f, data.z);
            target = child.position;
            Save();
        }

        static GameObject Make(PrimitiveType type, string name, Vector3 position, Vector3 scale, Color colour)
        {
            var go = GameObject.CreatePrimitive(type);
            go.name = name;
            go.transform.position = position;
            go.transform.localScale = scale;
            go.GetComponent<Renderer>().material.color = colour;
            return go;
        }

        void Update()
        {
            fps = Mathf.Lerp(fps, 1f / Mathf.Max(Time.unscaledDeltaTime, 0.0001f), 0.05f);

            // A tap or a click picks a point on the ground. The figure walks there.
            if (Input.GetMouseButtonDown(0))
            {
                var ray = cam.ScreenPointToRay(Input.mousePosition);
                if (new Plane(Vector3.up, Vector3.zero).Raycast(ray, out float distance))
                {
                    var point = ray.GetPoint(distance);
                    var flat = new Vector2(point.x, point.z);
                    if (flat.magnitude > 7.5f) flat = flat.normalized * 7.5f;   // stay on the island
                    target = new Vector3(flat.x, 1f, flat.y);
                }
            }

            child.position = Vector3.MoveTowards(child.position, target, Speed * Time.deltaTime);
            cam.transform.position = child.position + new Vector3(0f, 9f, -8f);
            cam.transform.LookAt(child.position);
        }

        void OnApplicationPause(bool paused) { if (paused) Save(); }
        void OnApplicationQuit() { Save(); }

        SaveData Load()
        {
            try { if (File.Exists(SavePath)) return JsonUtility.FromJson<SaveData>(File.ReadAllText(SavePath)) ?? new SaveData(); }
            catch (System.Exception e) { Debug.LogWarning("Access check: could not read the save. " + e.Message); }
            return new SaveData();
        }

        void Save()
        {
            if (child == null) return;
            var data = new SaveData { launches = launches, x = child.position.x, z = child.position.z };
            try { File.WriteAllText(SavePath, JsonUtility.ToJson(data)); }
            catch (System.Exception e) { Debug.LogWarning("Access check: could not write the save. " + e.Message); }
        }

        void OnGUI()
        {
            var style = new GUIStyle(GUI.skin.label) { fontSize = Mathf.Max(18, Screen.height / 32) };
            style.normal.textColor = new Color(0.14f, 0.19f, 0.20f);
            GUI.Label(new Rect(24, 24, Screen.width - 48, Screen.height / 3),
                "The Little Dhow: access check\nTap the island to walk.\n" +
                "Opened " + launches + " time(s). " + Mathf.RoundToInt(fps) + " frames a second.\n" +
                "Unity " + Application.unityVersion + ", version " + Application.version, style);
        }
    }
}
