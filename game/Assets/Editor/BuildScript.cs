// Command-line build for Android. Run by the build service, or locally with:
//   Unity -batchmode -quit -projectPath game -executeMethod LittleDhow.EditorTools.BuildScript.BuildAndroid
// It sets the player options in code, so no hand-edited settings files are needed yet.
using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace LittleDhow.EditorTools
{
    public static class BuildScript
    {
        const string ScenePath = "Assets/Scenes/Boot.unity";

        public static void BuildAndroid()
        {
            string output = Argument("-customBuildPath") ?? "build/Android/LittleDhow.apk";
            if (!output.EndsWith(".apk", StringComparison.OrdinalIgnoreCase)) output = Path.Combine(output, "LittleDhow.apk");
            Directory.CreateDirectory(Path.GetDirectoryName(Path.GetFullPath(output)));

            PlayerSettings.companyName = "Little Dhow";
            PlayerSettings.productName = "Little Dhow access check";
            PlayerSettings.SetApplicationIdentifier(NamedBuildTarget.Android, "app.littledhow.accesscheck");
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.defaultInterfaceOrientation = UIOrientation.LandscapeLeft;
            EditorUserBuildSettings.buildAppBundle = false;

            if (!File.Exists(ScenePath))
            {
                Directory.CreateDirectory(Path.GetDirectoryName(ScenePath));
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                EditorSceneManager.SaveScene(scene, ScenePath);
            }

            var report = BuildPipeline.BuildPlayer(new BuildPlayerOptions
            {
                scenes = new[] { ScenePath },
                locationPathName = output,
                target = BuildTarget.Android,
                options = BuildOptions.None,
            });

            var summary = report.summary;
            Debug.Log("Little Dhow build: " + summary.result + ", " + summary.totalSize + " bytes, " + summary.totalErrors + " errors, written to " + output);
            if (summary.result != BuildResult.Succeeded) EditorApplication.Exit(1);
        }

        static string Argument(string name)
        {
            var args = Environment.GetCommandLineArgs();
            for (int i = 0; i < args.Length - 1; i++) if (args[i] == name) return args[i + 1];
            return null;
        }
    }
}
